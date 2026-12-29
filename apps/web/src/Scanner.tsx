import {useEffect,useRef,useState} from "react";
import {type Catalog,path} from "./model";

type Detector = new (options:{formats:string[]}) => {
  detect(video:HTMLVideoElement):Promise<{rawValue:string}[]>
};
export function Scanner({c}:{c:Catalog}){
  const video=useRef<HTMLVideoElement>(null);
  const [active,setActive]=useState(false);
  const [id,setId]=useState("");
  const [message,setMessage]=useState("");
  function resolve(raw:string){
    const key=raw.trim().toUpperCase();
    const matches=c.equipment.filter(e=>[e.id,e.asset_tag].some(v=>v?.trim().toUpperCase()===key));
    setActive(false);
    if(!key || /[/:]/.test(key) || matches.length!==1){
      setMessage("Identificação ausente ou ambígua. Confira o código no cadastro.");
      return;
    }
    location.hash=path("equipment",matches[0].id);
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
      <label>Código do ativo ou família<input value={id} onChange={e=>setId(e.target.value)} required/></label>
      <button className="primary">Abrir ficha</button>
      <p role="status">{message}</p>
      <a href={path("equipment")}>Consultar cadastro</a>
    </form></>
}
