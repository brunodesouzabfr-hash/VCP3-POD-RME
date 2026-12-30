import {useEffect,useRef,useState} from "react";
import {type Catalog,type Equipment,display,path} from "./model";

type Detector = new (options:{formats:string[]}) => {
  detect(video:HTMLVideoElement):Promise<{rawValue:string}[]>
};
export function Scanner({c}:{c:Catalog}){
  const video=useRef<HTMLVideoElement>(null);
  const [active,setActive]=useState(false);
  const [id,setId]=useState("");
  const [message,setMessage]=useState("");
  const [selected,select]=useState<Equipment>();
  const [manual,choose]=useState("");
  function resolve(raw:string){
    const key=raw.trim().toUpperCase();
    const matches=c.equipment.filter(e=>[e.id,e.asset_tag].some(v=>v?.trim().toUpperCase()===key));
    setActive(false);select(undefined);
    if(!key || /[/:]/.test(key) || matches.length!==1){
      setMessage("Identificação ausente ou ambígua. Confira o código no cadastro.");
      return;
    }
    select(matches[0]);setMessage("");
  }
  useEffect(()=>{
    if(!active)return;
    let closed=false, stream:MediaStream|undefined, timer=0;
    const stop=()=>stream?.getTracks().forEach(t=>t.stop());
    async function start(){
      try{
        const Reader=(window as Window & {BarcodeDetector?:Detector}).BarcodeDetector;
        if(!Reader)throw Error();
        const reader=new Reader({formats:["qr_code"]});
        stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"},audio:false});
        if(closed||!video.current){stop();return}
        video.current.srcObject=stream;
        await video.current.play();
        while(!closed && video.current){
          const codes=await reader.detect(video.current);
          if(closed)return;
          if(codes.length){resolve(codes.length===1?codes[0].rawValue:"");return}
          await new Promise(r=>{timer=window.setTimeout(r,240)});
        }
      }catch{
        if(!closed){setMessage("Leitor indisponível. Digite o código do equipamento.");setActive(false)}
      }
    }
    start();
    const hide=()=>{if(document.hidden)setActive(false)};
    document.addEventListener("visibilitychange",hide);
    return ()=>{closed=true;stop();clearTimeout(timer);document.removeEventListener("visibilitychange",hide)};
  },[active,c]);
  return <><h1>Escanear equipamento</h1>
    <p className="notice">Use somente em local seguro e autorizado. Confirme o modelo na ficha.</p>
    <form className="sheet fieldform" onSubmit={e=>{e.preventDefault();resolve(id)}}>
      {active&&<video muted playsInline ref={video} style={{width:"100%"}}/>}
      <button type="button" onClick={()=>{setMessage("");setActive(!active)}}>{active?"Encerrar câmera":"Ler QR com a câmera"}</button>
      <label>Código do ativo ou família<input value={id} onChange={e=>{setId(e.target.value);select(undefined);choose("")}} required/></label>
      <button className="primary">Localizar cadastro</button>
      <p role="status">{message}</p>
    </form>
    <section className="guidePanel"><h2>Ou escolha a família</h2><label>Equipamento<select aria-label="Equipamento" value={manual} onChange={e=>{choose(e.target.value);select(c.equipment.find(x=>x.id===e.target.value));setActive(false);setMessage("")}}><option value="">Selecionar</option>{c.equipment.map(x=><option key={x.id} value={x.id}>{display(x.id)}</option>)}</select></label></section>
    {selected&&<section className="guidePanel"><h2>Confira: {display(selected.id)}</h2><p>{selected.modelo} · {selected.asset_tag||"Tag da unidade pendente"}. O cadastro não comprova a identidade física; confirme modelo e tag na máquina em condição segura.</p><a className="primary" href={path("guide",selected.id)}>Iniciar guia desta família</a><a className="secondary" href={path("equipment",selected.id)}>Consultar ficha</a></section>}</>
}
