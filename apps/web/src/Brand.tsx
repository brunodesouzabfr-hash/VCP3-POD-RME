import {useEffect,useState} from "react";
const key="vcp3-cajamar-logo";
export function BrandImage(){
 const [src,set]=useState(()=>localStorage.getItem(key)||"./rme-vcp3.png");
 useEffect(()=>{const refresh=()=>set(localStorage.getItem(key)||"./rme-vcp3.png");window.addEventListener("brand-change",refresh);return()=>window.removeEventListener("brand-change",refresh)},[]);
 return <img className="brandImage" src={src} alt="Identidade RME VCP3"/>;
}
export function BrandImport(){
 const [message,set]=useState("");
 return <div className="brandImport"><label>Logo VCP3 Cajamar<input type="file" accept="image/png,image/jpeg,image/webp" onChange={async e=>{
 const f=e.target.files?.[0];if(!f)return;
 try{if(!["image/png","image/jpeg","image/webp"].includes(f.type)||f.size>3*1024*1024)throw Error();
 const bitmap=await createImageBitmap(f);bitmap.close();
 const result=await new Promise<string>((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result));r.onerror=no;r.readAsDataURL(f)});
 localStorage.setItem(key,result);window.dispatchEvent(new Event("brand-change"));set("Logo aplicada neste navegador.");
 }catch{set("Selecione um PNG, JPEG ou WebP válido de até 3 MB.")}}}/></label><small role="status">{message}</small></div>
}
