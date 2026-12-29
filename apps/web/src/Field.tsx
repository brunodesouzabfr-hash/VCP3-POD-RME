import {useEffect,useRef,useState} from "react";
import {snapshot,fieldFiles} from "./snapshot";

type Point={x:number;y:number;label:string};
type RecordView={file:string;source:string;seconds:number;title:string;pins:Point[];sha256:string;originalSha256:string};
type Entry=RecordView & {blob?:File};

async function readPack(files:File[]){
  const index=files.find(f=>f.name==="campo.json");
  if(!index||index.size>1024*1024||!crypto.subtle)throw Error();
  const rows:RecordView[]=JSON.parse(await index.text());
  if(!Array.isArray(rows)||!rows.length||rows.length>200)throw Error();
  const entries:Entry[]=[];
  for(const r of rows){
    const blob=files.find(f=>f.name===r.file);
    if(!blob||blob.size>64*1024*1024||entries.some(e=>e.file===r.file)||
      !/^[\w-]+\.(jpg|mp4)$/.test(r.file)||typeof r.source!=="string"||
      !Number.isFinite(r.seconds)||r.seconds<0||typeof r.title!=="string"||
      !Array.isArray(r.pins)||r.pins.length>40||!r.pins.every(p=>
        [p.x,p.y].every(n=>Number.isFinite(n)&&n>=0&&n<=100)&&typeof p.label==="string"))throw Error();
    const digest=await crypto.subtle.digest("SHA-256",await blob.arrayBuffer());
    if(Array.from(new Uint8Array(digest),v=>v.toString(16).padStart(2,"0")).join("")!==r.sha256)throw Error();
    entries.push({...r,blob});
  }
  return entries;
}
function Detail({entry:e}:{entry:Entry}){
  const [url,setUrl]=useState("");
  const [choice,choose]=useState(0);
  const [zoom,Z]=useState(false);
  useEffect(()=>{
    if(!e.blob){setUrl("./campo/"+encodeURIComponent(e.file));return}
    const src=URL.createObjectURL(e.blob);
    setUrl(src);
    return ()=>URL.revokeObjectURL(src);
  },[e]);
  return <section className="fieldDetail">
    <h2>{e.title}</h2><p>{e.source} · {e.seconds.toFixed(3)} s</p>
    {url&&(e.file.endsWith(".mp4")?<video src={url} controls muted playsInline/>:<>
      <button onClick={()=>Z(!zoom)}>{zoom?"Ajustar imagem":"Ampliar imagem"}</button>
      <div className="pan" tabIndex={0} aria-label="Imagem com pontos de referência">
        <div style={{position:"relative",width:zoom?"220%":"100%"}}>
          <img src={url} alt={e.title}/>
          {e.pins.map((p,i)=><button className="pin" style={{left:p.x+"%",top:p.y+"%"}} aria-label={String(i+1)+" "+p.label} aria-pressed={choice===i} key={i} onClick={()=>choose(i)}>{i+1}</button>)}
        </div>
      </div>
      <p role="status">{e.pins[choice]?.label}</p>
      {e.pins.map((p,i)=><button className="pointRow" aria-pressed={choice===i} key={i} onClick={()=>{choose(i);Z(false)}}>{i+1} · {p.label}</button>)}
    </>)}
    <details><summary>Rastreabilidade e limites</summary>
      <p>{e.blob?"Arquivo verificado contra o manifesto local.":"Conteúdo do pacote portátil. Verifique os hashes antes de usar."} O hash confere integridade, não autoria. Validar origem, variante e permissão antes de associar à ficha.</p>
      <p>SHA-256 da mídia · {e.sha256}</p><p>Original declarado · {e.originalSha256}</p>
      <p>Função, falhas, peças, soluções e restrições específicas dependem de documento vigente.</p>
    </details>
  </section>
}
export function Field(){
  const bundled:Entry[]=snapshot?.mode==="portable" ? (snapshot as {field?:RecordView[]}).field||[] : [];
  const [entries,setEntries]=useState<Entry[]>(bundled);
  const [msg,M]=useState("");
  const [index,I]=useState(0);
  const [busy,B]=useState(false);
  useEffect(()=>{
    if(!fieldFiles.length)return;
    let live=true;
    B(true);
    readPack(fieldFiles).then(list=>{if(live)setEntries(list)}).catch(()=>{if(live)M("Arquivos de campo incompletos.")}).finally(()=>{if(live)B(false)});
    return ()=>{live=false};
  },[]);
  const input=useRef<HTMLInputElement>(null);
  return <><h1>Imagens de campo</h1>
    <p className="notice">Consulta visual. A ordem das imagens não comprova fluxo, conexão ou condição operacional. Não usar para definir intervenção ou bloqueio.</p>
    {snapshot?.mode==="demo"?<p>Conteúdo de campo disponível somente na aplicação privada.</p>:<>
      {bundled.length>0&&entries!==bundled&&<button onClick={()=>{I(0);setEntries(bundled);M("")}}>Reabrir acervo incluído</button>}<label>Selecione campo.json e as mídias extraídas juntas
        <input ref={input} type="file" multiple accept=".json,.jpg,.mp4" disabled={busy} onChange={async ev=>{
          const files=Array.from(ev.target.files||[]);
          if(!files.length)return;
          B(true);M("Verificando mídias…");setEntries([]);I(0);
          try{
            const list=await readPack(files);
            setEntries(list);M(list.length+" mídias verificadas nesta sessão.");
          }catch{M("Pacote incompleto ou inválido. Confira os arquivos e use localhost ou HTTPS.")}
          finally{B(false);if(input.current)input.current.value=""}
        }}/>
      </label>
      <p role="status">{msg}</p>
      {entries.length>0&&<>
        <button onClick={()=>{setEntries([]);M("");I(0)}}>Fechar pacote</button>
        <div className="fieldGrid">
          <nav aria-label="Sequência das filmagens">{entries.map((e,i)=><button key={e.file} aria-pressed={i===index} onClick={()=>I(i)}>{e.title}</button>)}</nav>
          <Detail key={entries[index].file+entries[index].sha256} entry={entries[index]}/>
        </div>
      </>}
    </>}
  </>
}
