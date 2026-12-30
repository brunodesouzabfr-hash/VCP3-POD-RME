import {useEffect,useRef,useState} from "react";
import type {Entry} from "./Shift";
import {auditTitle} from "./maintenance";
import {Cloud, RefreshCw, LogOut} from "lucide-react";
import "./shared.css";

type Session={login:string;uid:string;role:"consulta"|"tecnico";expires:number;key:CryptoKey;token:string};
type Pending={id:string;iv:Uint8Array;payload:ArrayBuffer};
type Summary=Omit<Entry,"before"|"after">&{received:number;matches:number|null;category_matches?:number|null;before:unknown[];after:unknown[]};
type Page={items:Summary[];next:number|null};
export type Journal={login:string;readonly:boolean;enqueue:(item:Entry)=>Promise<void>};
const privateMode=document.querySelector('meta[name="rme-service"]')?.getAttribute("content")==="private-v1";
class HttpError extends Error{constructor(public status:number){super("API")}}
async function api<T>(token:string,path:string,doc?:Entry):Promise<T>{
 const response=await fetch("/rme/v1/"+path,{
  method:doc?"POST":"GET",headers:{Authorization:"Bearer "+token,...(doc?{"Content-Type":"application/json"}:{})},
  body:doc?JSON.stringify(doc):undefined,cache:"no-store",credentials:"same-origin",redirect:"error",signal:AbortSignal.timeout(45000)
 });
 if(!response.ok)throw new HttpError(response.status);
 return response.json()
}
async function queue<T>(uid:string,op:(s:IDBObjectStore)=>IDBRequest<T>){
 const db=await new Promise<IDBDatabase>((resolve,reject)=>{
  const req=indexedDB.open("rme-outbox-"+uid,1);
  req.onupgradeneeded=()=>req.result.createObjectStore("pending",{keyPath:"id"});
  req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)
 });
 try{return await new Promise<T>((resolve,reject)=>{
  const tx=db.transaction("pending","readwrite"),req=op(tx.objectStore("pending"));
  tx.oncomplete=()=>resolve(req.result);tx.onabort=()=>reject(tx.error);
 })}finally{db.close()}
}
async function seal(session:Session,doc:Entry){
 const iv=crypto.getRandomValues(new Uint8Array(12));
 const payload=await crypto.subtle.encrypt({name:"AES-GCM",iv,additionalData:new TextEncoder().encode(doc.id)},
   session.key,new TextEncoder().encode(JSON.stringify(doc)));
 await queue(session.uid,s=>s.add({id:doc.id,iv,payload}));
}
async function openEntry(session:Session,id:string){
 const row:Pending=await queue(session.uid,s=>s.get(id));
 const bytes=await crypto.subtle.decrypt({name:"AES-GCM",iv:new Uint8Array(row.iv),additionalData:new TextEncoder().encode(id)},session.key,row.payload);
 const doc=JSON.parse(new TextDecoder().decode(bytes)) as Entry;
 if(doc.id!==id||doc.author!==session.login)throw Error();
 return doc
}

function Item({row,session,onExit}:{row:Summary;session:Session;onExit:()=>void}){
 const [photos,show]=useState<Entry>(),[error,setError]=useState(false);
 async function load(){
  try{show(await api<Entry>(session.token,"detail?id="+encodeURIComponent(row.id)));setError(false)}
  catch(e){if(e instanceof HttpError&&e.status===401)onExit();else setError(true)}
 }
 return <details onToggle={e=>{if(!e.currentTarget.open)show(undefined)}}>
  <summary>{row.team} · {row.asset} · {auditTitle(row.audit)||(row.incident?"Desvio":"Ronda")} {row.code} · {new Date(row.time).toLocaleString("pt-BR")}</summary>
  <p>{row.author} · {row.source} · Revisão pendente</p>
  <p>Recebido em {new Date(row.received*1000).toLocaleString("pt-BR")}</p>
  {row.audit&&<p>{row.audit.category} · {row.audit.risk} · {row.audit.outcome}{row.audit.candidate&&" · "+row.audit.candidate}</p>}
  {row.category_matches!=null&&<b>{row.category_matches} relato(s) nesta categoria sem código (não comprova mesma causa)</b>}
  {row.matches!==null&&<b>{row.matches} relato(s) deste código no ativo</b>}
  {row.answers.map((a,i)=><p key={i}>{a.question} {a.answer}</p>)}
  <p>{row.description}</p>
  {row.correction&&<p>Correção relatada · {row.correction}</p>}
  {!!(row.before.length+row.after.length)&&!photos&&<button onClick={load}>Ver fotos ({row.before.length+row.after.length})</button>}
  {error&&<p role="alert">Não foi possível abrir as fotos.</p>}
  {photos&&(["before","after"] as const).map(k=>photos[k].map((src,i)=><figure key={k+i}>
   <img src={src} alt={k==="before"?"Condição observada":"Correção relatada"}/>
   <figcaption>{k==="before"?"Condição observada":"Correção relatada"} · {i+1}</figcaption>
  </figure>))}
 </details>
}

function Connected({session,leave,children}:{session:Session;leave:()=>void;children:(journal:Journal,history:(machine:string)=>React.ReactNode)=>React.ReactNode}){
 const [pending,count]=useState<number>(),[syncing,working]=useState(false),[status,note]=useState("");
 const [version,refresh]=useState(0),[last,setLast]=useState("");
 const alive=useRef(true),running=useRef(false),again=useRef(false);
 const reader=session.role==="consulta";
 async function sync(){
  if(!alive.current)return;
  if(session.expires*1000<=Date.now()){leave();return}
  if(running.current){again.current=true;return}
  running.current=true;working(true);
  try{
   const ids=await queue(session.uid,s=>s.getAllKeys());
   count(ids.length);
   if(!navigator.onLine){note("Sem rede. A fila ficará neste perfil até a reconexão.");return}
   let failed=0;
   for(const key of ids){
    if(!alive.current||reader||session.expires*1000<=Date.now())break;
    const id=String(key);
    try{
     const doc=await openEntry(session,id);
     if(!alive.current)return;
     const ack=await api<{id:string;received:number}>(session.token,"reports",doc);
     if(ack.id!==id||!ack.received)throw Error();
     await queue(session.uid,s=>s.delete(id))
    }catch(e){
     if(e instanceof HttpError&&[409,413,422].includes(e.status)){failed++;continue}
     throw e
    }
   }
   count(await queue(session.uid,s=>s.count()));
   if(!alive.current)return;
   note(failed?failed+" registro(s) com conflito ou dados inválidos. A fila foi preservada. Consulte a TI.":reader&&ids.length?"Há registros pendentes. Solicite permissão de escrita.":"");
   refresh(v=>v+1);
  }catch(e){
   if(e instanceof HttpError&&[401,403].includes(e.status)){leave();return}
   note("Falha ao sincronizar. A fila foi preservada. Confira a conexão e tente novamente.")
  }finally{
   running.current=false;working(false);
   if(again.current&&alive.current){again.current=false;void sync()}
  }
 }
 useEffect(()=>{
  alive.current=true;
  const handle=()=>{void sync()};
  const retry=window.setInterval(handle,60000);
  window.addEventListener("online",handle);window.addEventListener("offline",handle);
  handle();
  return ()=>{alive.current=false;clearInterval(retry);window.removeEventListener("online",handle);window.removeEventListener("offline",handle)}
 },[]);
 const journal={login:session.login,readonly:reader,enqueue:async(doc:Entry)=>{
   if(reader||!alive.current||Date.now()>=session.expires*1000)throw Error();
   await seal(session,doc);void sync()
 }};
 return <>
  <div className="cloudBar">
    <div><b><Cloud size={19}/> Diário da equipe · {session.login}</b>
     <span>{reader?"Somente consulta":"Técnico"} · {pending??"…"} na fila{last&&" · Consulta às "+last}</span></div>
    <button disabled={syncing} onClick={()=>void sync()}><RefreshCw size={17}/>{syncing?"Atualizando":"Sincronizar"}</button>
    <button onClick={leave}><LogOut size={17}/>Sair</button>
    {status&&<span role="status">{status}</span>}
  </div>
  {children(journal,machine=><History key={machine} machine={machine} session={session} version={version} onExit={leave} setLast={setLast}/>)}
 </>
}

function History({machine,session,version,onExit,setLast}:{machine?:string;session:Session;version:number;onExit:()=>void;setLast:(time:string)=>void}){
 const [page,setPage]=useState<Page>(),[error,err]=useState(false),[loading,wait]=useState(false);
 const counter=useRef(0);
 async function load(cursor?:number){
  const seq=++counter.current;
  wait(true);
  try{
   const data=await api<Page>(session.token,"reports?machine="+encodeURIComponent(machine||"")+(cursor?"&before="+cursor:""));
   if(counter.current!==seq)return;
   setPage(old=>cursor&&old?{...data,items:old.items.concat(data.items)}:data);
   setLast(new Date().toLocaleTimeString("pt-BR"));err(false)
  }catch(e){
   if(e instanceof HttpError&&e.status===401)onExit();
   else if(counter.current===seq)err(true)
  }finally{if(counter.current===seq)wait(false)}
 }
 useEffect(()=>{if(machine)void load();return ()=>{counter.current++}},[machine,version]);
 return <section className="teamHistory"><h2>Histórico da equipe</h2>
  <p>BLUE + RED · Relatos pendentes de revisão. Contagem por máquina, ativo e código ou categoria sem código.</p>
  {error&&<p role="alert">Sem atualização. Dados exibidos podem estar desatualizados.</p>}
  {loading&&<p>Consultando…</p>}
  {page?.items.length===0&&!error&&<p>Sem registros compartilhados neste equipamento.</p>}
  {page?.items.map(r=><Item key={r.id} row={r} session={session} onExit={onExit}/>)}
  {page?.next&&<button onClick={()=>void load(page.next!)} disabled={loading}>Carregar anteriores</button>}
 </section>
}

export function Access({children}:{children:(journal?:Journal,history?:(machine:string)=>React.ReactNode)=>React.ReactNode}){
 const [session,sign]=useState<Session>(),[notice,message]=useState(""),[busy,setBusy]=useState(false);
 function exit(){sign(undefined);message("Sessão encerrada. Pendências só serão reenviadas com a mesma conta.")}
 useEffect(()=>{
  if(!session)return;
  let idle:number;
  const reset=()=>{clearTimeout(idle);idle=window.setTimeout(exit,15*60*1000)};
  const expires=window.setTimeout(exit,Math.max(0,session.expires*1000-Date.now()));
  window.addEventListener("pointerdown",reset);window.addEventListener("keydown",reset);reset();
  return ()=>{clearTimeout(expires);clearTimeout(idle);window.removeEventListener("pointerdown",reset);window.removeEventListener("keydown",reset)}
 },[session]);
 if(!privateMode)return children();
 if(session)return <Connected session={session} leave={exit}>{children}</Connected>;
 return <section className="teamLogin">
   <Cloud size={32}/><h1>Diário compartilhado</h1>
   <p>As equipes BLUE e RED consultam o mesmo histórico. Sua chave identifica sua conta, independentemente do turno.</p>
   <form onSubmit={async e=>{
    e.preventDefault();const form=e.currentTarget;
    const token=String(new FormData(form).get("access")).trim();form.reset();setBusy(true);
    try{
     if(!isSecureContext)throw Error();
     const me=await api<Omit<Session,"key"|"token">&{queue_key:string}>(token,"me");
     const key=await crypto.subtle.importKey("raw",Uint8Array.from(atob(me.queue_key),c=>c.charCodeAt(0)),"AES-GCM",false,["encrypt","decrypt"]);
     sign({uid:me.uid,login:me.login,role:me.role,expires:Math.min(me.expires,Date.now()/1000+8*3600),key,token});
    }catch{message("Acesso indisponível. Verifique a rede interna, o HTTPS e a validade da chave.")}
    finally{setBusy(false)}
   }}>
   <label>Chave individual<input required name="access" type="password" autoComplete="off" maxLength={90}/></label>
   <button disabled={busy}>Acessar equipe</button></form>
   <p role="alert">{notice}</p>
   <small>Entre com rede. Se o sinal cair, permaneça na ronda. Sessão de até 8 horas com saída após 15 minutos de inatividade.</small>
 </section>
}
