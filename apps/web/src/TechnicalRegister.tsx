import {useEffect,useState} from "react";
import {type Catalog,display,path} from "./model";
import {Empty,GroupSelect,Head,Notice,Section,MachineThumb} from "./common";
import {energyKinds,hazardKinds,validationQuestions} from "./technical";
import "./technical.css";

type CollectionRow={id:string;family:string;point:string;reference:string;state:string;page:number;row:number};
type AuditFailure={id:string;family:string;symptom:string;hypothesis:string;referral:string;validation:string;page:number;row:number};
type PrivateSupplement={schema:"vcp3.technical-supplement.v1";sources:{name:string;sha256:string;role:string}[];collection:CollectionRow[];failures:AuditFailure[];questions:{id:string;question:string;source:string}[]};
const isObj=(x:unknown):x is Record<string,unknown>=>x!==null&&typeof x==="object"&&!Array.isArray(x);
const strings=(x:Record<string,unknown>,keys:string[])=>keys.every(k=>typeof x[k]==="string"&&(x[k] as string).length<=15000);
function parseSupplement(text:string,c:Catalog):PrivateSupplement {
 const x:unknown=JSON.parse(text);
 if(!isObj(x)||x.schema!=="vcp3.technical-supplement.v1")throw Error();
 const family=(v:unknown)=>c.equipment.some(e=>e.id===v);
 const validRows=(v:unknown,check:(r:Record<string,unknown>)=>boolean)=>Array.isArray(v)&&v.length<=1000&&v.every(r=>isObj(r)&&check(r));
 if(!validRows(x.sources,r=>strings(r,["name","sha256","role"])&&/^[a-f0-9]{64}$/.test(String(r.sha256)))||
    !validRows(x.collection,r=>strings(r,["id","family","point","reference","state"])&&family(r.family)&&Number.isInteger(r.page)&&Number.isInteger(r.row))||
    !validRows(x.failures,r=>strings(r,["id","family","symptom","hypothesis","referral","validation"])&&family(r.family)&&Number.isInteger(r.page)&&Number.isInteger(r.row))||
    !validRows(x.questions,r=>strings(r,["id","question","source"])))throw Error();
 return x as unknown as PrivateSupplement;
}
type Draft={id:string;time:string;kind:string;family:string;fields:Record<string,string>;hazards:string[];energies:string[];attachment?:File;state:"PENDENTE"};
const privateMode=document.querySelector('meta[name="rme-service"]')?.getAttribute("content")==="private-v1";
async function getDrafts<T>(mode:IDBTransactionMode,op:(s:IDBObjectStore)=>IDBRequest<T>):Promise<T>{
 const db=await new Promise<IDBDatabase>((ok,fail)=>{const r=indexedDB.open("vcp3-technical-drafts",1);r.onupgradeneeded=()=>r.result.createObjectStore("drafts",{keyPath:"id"});r.onsuccess=()=>ok(r.result);r.onerror=()=>fail(r.error);});
 try{return await new Promise<T>((ok,fail)=>{const tx=db.transaction("drafts",mode),req=op(tx.objectStore("drafts"));tx.oncomplete=()=>ok(req.result);tx.onabort=()=>fail(tx.error);tx.onerror=()=>fail(tx.error);});}finally{db.close()}
}
function Attachment({file}:{file:File}) {
 const [url,U]=useState("");
 useEffect(()=>{const u=URL.createObjectURL(file);U(u);return()=>URL.revokeObjectURL(u)},[file]);
 return url?<a href={url} target="_blank" rel="noreferrer"><img src={url} alt="Evidência anexada ao rascunho"/><small>{file.name} · abrir foto</small></a>:null;
}
export function TechnicalRegister({c,initial=""}:{c:Catalog;initial?:string}){
 const [family,G]=useState(initial),[kind,K]=useState("Segurança / perigo"),[question,Q]=useState("");
 const [records,R]=useState<Draft[]>([]),[msg,M]=useState(""),[saving,S]=useState(false),[supplement,P]=useState<PrivateSupplement>(),[importStatus,I]=useState("");
 const [consent,C]=useState(false);
 const asset=c.equipment.find(e=>e.id===family);
 useEffect(()=>{if(!privateMode)getDrafts("readonly",s=>s.getAll()).then(R).catch(()=>M("Armazenamento local indisponível."));},[]);
 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();if(!consent||saving||privateMode)return;
  const f=e.currentTarget, data=new FormData(f), fields:Record<string,string>={};
  for(const k of ["plant","area","line","tag","subsystem","component","source","revision","owner","author","observation","isolation","method","evidence","reading","unit","context","question"]){fields[k]=String(data.get(k)||"").trim();}
  if(!fields.author||!fields.owner||!fields.observation||(!family&&!question)){M("Informe os campos obrigatórios e a família ou pergunta.");return}
  const file=data.get("photo");const attachment=file instanceof File&&file.size?file:undefined;
  if(attachment&&(attachment.size>6000000||!["image/jpeg","image/png","image/webp"].includes(attachment.type))){M("Use uma imagem JPEG, PNG ou WebP de até 6 MB.");return}
  S(true);
  try{
   const record:Draft={id:crypto.randomUUID(),time:new Date().toISOString(),kind,family,fields,state:"PENDENTE",hazards:data.getAll("hazard").map(String),energies:data.getAll("energy").map(String),attachment};
   await getDrafts("readwrite",s=>s.add(record));R(old=>[record,...old]);f.reset();C(false);M("Rascunho salvo somente neste navegador. Revisão e validação local pendentes.");
  }catch{M("Falha ao salvar. Use os canais oficiais.")}
  finally{S(false)}
 }
 const docs=c.documents.filter(d=>d.group===family&&!d.archived);
 const labels:Record<string,string>={plant:"Planta",area:"Área",line:"Linha",tag:"Tag/serial/variante",subsystem:"Subsistema",component:"Componente/localização",source:"Documento",revision:"Revisão/data",owner:"Responsável pela validação",author:"Autor declarado",observation:"Observação/questão",isolation:"Placard/pontos documentados",method:"Método autorizado/evidência",evidence:"ID da evidência/OS",reading:"Leitura registrada",unit:"Unidade",context:"Contexto/condição",question:"Pergunta"};
 return <>
  <Head title="Segurança, ativos e pendências" sub="Organização técnica e coleta de evidências — nenhum registro libera trabalho."/>
  <Notice/>
  <div className="sheet pad technicalForm"><label>Família <GroupSelect c={c} value={family} onChange={G}/></label>
  {asset&&<a className="contextRow" href={path("equipment",family)}><MachineThumb id={family}/>{display(family)} · {asset.modelo}</a>}
  <p>Identificação da unidade física, validade dos documentos e autorização são verificações independentes.</p>
  {asset&&<dl><dt>Modelo de referência</dt><dd>{asset.modelo}</dd><dt>Identificação no inventário</dt><dd>{asset.identificacao}</dd><dt>Tag da unidade</dt><dd>{asset.asset_tag||"Pendente de confirmação"}</dd></dl>}
  {asset&&<p><a href={path("procedures",family)}>{docs.length} documentos principais (vigência pendente)</a> · <a href={path("solutions",family)}>Buscar sintomas</a></p>}
  </div>
  <Section title="Fila de validação — pontos de esmagamento"/>
  <p>Questões do treinamento recuperadas de compilação secundária. Não são gabarito, frequência, limite ou método aprovado.</p>
  <div className="sheet pad">{validationQuestions.map(([id,title])=><div className="technicalRecord" key={id}><small className="technicalState">Pendente · {id}</small><p>{title}</p><button type="button" onClick={()=>{Q(id);K("Validação documental");document.getElementById("technical-draft")?.scrollIntoView({block:"start"})}}>Preparar validação</button></div>)}</div>
  <Section title="Importar complemento técnico privado"/>
  <div className="sheet pad technicalForm">
   <p>Abra o JSON de reconciliação no navegador autorizado. Não há envio à nuvem, armazenamento automático ou incorporação ao acervo publicado.</p>
   <label>Complemento técnico (.json)<input type="file" accept="application/json,.json" onChange={async e=>{const file=e.target.files?.[0];P(undefined);if(!file)return;try{if(file.size>3*1024*1024)throw Error();P(parseSupplement(await file.text(),c));I("Complemento carregado apenas nesta tela. Conteúdo de auditoria não equivale a manual oficial.");}catch{I("Arquivo inválido, incompatível ou acima de 3 MB.");}}}/></label>
   <p role="status">{importStatus}</p>
   {supplement&&<><button onClick={()=>{P(undefined);I("Complemento removido da tela.")}}>Fechar complemento</button>
    <details><summary>Proveniência ({supplement.sources.length} fontes)</summary>{supplement.sources.map(s=><p key={s.sha256+s.name}>{s.name} · {s.role}<small className="digest">SHA-256 {s.sha256}</small></p>)}</details>
    <h3>Coletas pendentes ({supplement.collection.filter(r=>!family||r.family===family).length})</h3>
    {supplement.collection.filter(r=>!family||r.family===family).map(r=><details className="technicalRecord" key={r.id}><summary>{r.id} · {display(r.family)} · {r.point} · Pendente</summary><p>{r.reference}</p><small>Planilha Coleta, linha {r.row} · parecer técnico rev. 01, p. {r.page}. Classificações [C/I/P] do parecer, não validação local.</small></details>)}
    <h3>Hipóteses suplementares ({supplement.failures.filter(r=>!family||r.family===family).length})</h3>
    {supplement.failures.filter(r=>!family||r.family===family).map(r=><details className="technicalRecord" key={r.id}><summary>{display(r.family)} · {r.symptom} · Hipótese</summary><p>{r.hypothesis}</p><p>Encaminhamento proposto no parecer: {r.referral}</p><p>Critério proposto, não aprovado: {r.validation}</p><small>Planilha Falhas, linha {r.row} · parecer rev. 01, p. {r.page}.</small></details>)}
    <h3>Origem das questões de segurança</h3>
    {supplement.questions.map(q=><details key={q.id} className="technicalRecord"><summary>{q.id} · Pendente</summary><p>{q.question}</p><p>Fonte recuperada: {q.source}</p><small>Enunciado ou compilação, não resposta oficial.</small></details>)}
    <p>Para validar esses pontos, confira a fonte original em ambiente autorizado. Não transfira dados entre unidades.</p></>}
  </div>
  <section id="technical-draft">
  <Section title="Registro técnico pendente"/>
  {privateMode?<div className="sheet pad"><p>Os registros compartilhados usam o fluxo autenticado. O cadastro técnico dedicado aguarda autorização e controle por recurso.</p><a className="row" href={path("rounds",family,"incident")}>Registrar desvio ou evidência no diário autenticado</a></div>:<>
  <form className="sheet fieldform technicalForm" onSubmit={submit}>
   <label>Categoria<select value={kind} onChange={e=>{K(e.target.value);Q("")}}>{["Segurança / perigo","Identificação de ativo","LOTO / energias","Comissionamento","Preventiva","Corretiva","Validação documental"].map(k=><option key={k}>{k}</option>)}</select></label>
   {kind==="Validação documental"&&<label>Pergunta<select name="question" value={question} onChange={e=>Q(e.target.value)}><option value="">Outra lacuna</option>{validationQuestions.map(([id,title])=><option key={id} value={id}>{id} · {title}</option>)}</select></label>}
   <label>Família <GroupSelect c={c} value={family} onChange={G}/></label>
   {!question&&<small>Selecione a família. Se a unidade não estiver identificada, deixe a tag pendente; não atribua uma tag por suposição.</small>}
   <details><summary>Hierarquia e unidade física</summary>{["plant","area","line","tag","subsystem","component"].map(k=><label key={k}>{labels[k]}<input name={k} maxLength={160}/></label>)}</details>
   {["Segurança / perigo","LOTO / energias","Comissionamento"].includes(kind)&&<><fieldset><legend>Perigos a investigar</legend>{hazardKinds.map(h=><label key={h}><input type="checkbox" name="hazard" value={h}/>{h}</label>)}</fieldset>
   <fieldset><legend>Fontes a confirmar (não mapa de isolamento)</legend>{energyKinds.map(h=><label key={h}><input type="checkbox" name="energy" value={h}/>{h}</label>)}</fieldset>
   <label>Placard ou ponto confirmado na fonte (opcional)<input name="isolation" maxLength={300}/></label><label>Método autorizado e evidência de verificação (referência, não instrução)<input name="method" maxLength={300}/></label></>}
   {["Comissionamento","Preventiva","Corretiva"].includes(kind)&&<div>{["reading","unit","context"].map(k=><label key={k}>{labels[k]}<input name={k} maxLength={300}/></label>)}</div>}
   <label>Observação, descrição, hipótese ou resposta a validar<textarea name="observation" required maxLength={8000}/></label>
   {["source","revision","evidence","owner","author"].map(k=><label key={k}>{labels[k]}{["owner","author"].includes(k)?" (obrigatório)":" (se disponível)"}<input name={k} required={["owner","author"].includes(k)} maxLength={300}/></label>)}
   <label>Foto autorizada opcional<input type="file" name="photo" accept="image/jpeg,image/png,image/webp"/></label>
   <label><input type="checkbox" checked={consent} onChange={e=>C(e.target.checked)} required/>Estou usando um dispositivo autorizado. Salvar rascunho somente neste navegador, sem sincronização ou validação automática.</label>
   <button className="primary" disabled={!consent||saving}>{saving?"Salvando…":"Salvar rascunho pendente"}</button>
   <p role="status">{msg}</p>
  </form>
  <Section title="Histórico local — não homologado"/>
  {records.filter(r=>!family||r.family===family||!r.family).length?records.filter(r=>!family||r.family===family||!r.family).map(r=><details className="sheet pad technicalRecord" key={r.id}><summary>{r.kind} · {display(r.family)||"Geral"} · Pendente · {new Date(r.time).toLocaleString("pt-BR")}</summary><small>ID {r.id} · autor declarado · somente local</small><dl>{Object.entries(r.fields).filter(([,v])=>v).map(([k,v])=><div key={k}><dt>{labels[k]||k}</dt><dd>{v}</dd></div>)}</dl><p>{[...r.hazards,...r.energies].join(" · ")}</p>{r.attachment&&<Attachment file={r.attachment}/>}</details>):<Empty>Sem rascunho armazenado para esta seleção.</Empty>}
  </>}
  </section>
  <p>Uma seleção de turno ou registro neste aparelho não autentica o autor. Não há aprovação automática. Use o procedimento e os canais corporativos vigentes.</p>
 </>;
}
