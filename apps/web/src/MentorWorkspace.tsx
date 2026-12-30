import {useEffect,useRef,useState,type FormEvent} from "react";
import {Cloud,LogOut,RefreshCw,LockKeyhole} from "lucide-react";
import {type Catalog,display,path} from "./model";
import {MachineThumb,Empty} from "./common";
import {lessons,baselineFields,handoverFields,documentarySource,playbooks,playbookId,candidates,privateMode,type MentorSource} from "./mentor";
import type {Team} from "./Shift";

type Kind="lesson"|"baseline"|"handover"|"playbook"|"plan";
type Scope={family:string;asset:string;write:boolean;review:boolean;receive:boolean};
type Identity={login:string;role:"tecnico"|"consulta";expires:number;scopes:Scope[]};
type Session=Identity&{token:string};
type Action="review"|"return"|"receive";
type Event={id:string;action:Action;note:string;at:number;author:string};
type State="PENDENTE"|"REVISADO"|"DEVOLVIDO"|"RECEBIDO";
type Draft={schema:"vcp3.mentor-shared.v1";id:string;createdAt:string;kind:Kind;family:string;asset:string;team:Team;source:MentorSource|null;relatedPlaybook:string|null;relatedFailure:string|null;fields:Record<string,string>;photo:string|null};
type RecordView=Omit<Draft,"photo">&{author:string;received:number;state:State;events:Event[];referenceCurrent:boolean|null;photo:{mime:string;sha256:string;size:number;content?:string}|null};
type Page={items:RecordView[];next:number|null};
type Requester=<T>(route:string,body?:unknown)=>Promise<T>;
const titles:Record<Kind,string>={lesson:"Lições aprendidas",baseline:"Referências de condição",handover:"Passagem de turno",playbook:"Revisão de playbook",plan:"Planner de propostas PM"};
const states:Record<State,string>={PENDENTE:"Pendente de revisão",REVISADO:"Revisado como registro",DEVOLVIDO:"Devolvido para curadoria",RECEBIDO:"Recebimento registrado"};
const actionLabels:Record<Action,string>={review:"Registrar revisão",return:"Devolver com pendências",receive:"Confirmar recebimento"};
const kinds=Object.keys(titles) as Kind[];
const playbookFields=[["applicability","Variante e aplicabilidade conferida ou pendente"],["criteria","Critérios documentais / lacunas"],["competence","Competência e autorização aplicáveis"],["safety","Restrições e referência de segurança"],["authority","Referência do responsável / processo oficial (não é aprovação do app)"],["evidence","Evidências e pontos a revisar"]] as const;
const planFields=[["title","Tarefa proposta para planejamento"],["cadence","Periodicidade proposta (não inferida)"],["anchor","Data inicial proposta"],["rationale","Justificativa e fonte da frequência"],["authority","Referência da autorização externa ou lacuna"],["criteria","Critérios documentais de aceite / lacunas"],["competence","Competência necessária"],["safety","Restrições de segurança documentadas"]] as const;
const fieldsets={lesson:lessons,baseline:baselineFields,handover:handoverFields,playbook:playbookFields,plan:planFields};
const required:Record<Kind,readonly string[]>={lesson:["title","symptom","evidence"],baseline:["parameter","value","unit","context"],handover:["period","pending"],playbook:playbookFields.map(([k])=>k),plan:planFields.map(([k])=>k)};
const cadences=[["DAILY","Diária"],["01W","Semanal"],["04W","A cada 4 semanas"],["12W","A cada 12 semanas"],["24W","A cada 24 semanas"],["26W","A cada 26 semanas"],["52W","A cada 52 semanas"],["MONTH","Mensal (calendário)"]];
class HttpError extends Error{constructor(public status:number){super("Mentor API")}}
async function request<T>(token:string,route:string,body?:unknown):Promise<T>{
 const r=await fetch("/rme/v1/mentor/"+route,{method:body===undefined?"GET":"POST",headers:{Authorization:"Bearer "+token,...(body===undefined?{}:{"Content-Type":"application/json"})},body:body===undefined?undefined:JSON.stringify(body),cache:"no-store",credentials:"same-origin",redirect:"error",signal:AbortSignal.timeout(45000)});
 if(!r.ok)throw new HttpError(r.status);return r.json();
}
const scopeKey=(s:Scope)=>JSON.stringify([s.family,s.asset]);
const query=(s:Scope,kind:Kind,cursor?:number)=>new URLSearchParams({family:s.family,asset:s.asset,kind,...(cursor?{before:String(cursor)}:{})});
function readPhoto(file:File){return new Promise<string>((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(String(r.result));r.onerror=()=>reject(r.error);r.readAsDataURL(file)})}
function apiMessage(error:unknown){return error instanceof HttpError?(error.status===409?"Conflito ou referência alterada. Atualize a consulta antes de reenviar.":error.status===422||error.status===413?"Dados ou evidência inválidos. Confira os campos e a fonte.":error.status===404?"Registro indisponível neste escopo.":error.status===403?"Permissão insuficiente ou revogada.":"Serviço indisponível."): "Sem confirmação do servidor. Confira sua conexão."}
function displayTime(value:number){return new Date(value*1000).toLocaleString("pt-BR")}

function CreateRecord({c,scope,kind,team,login,call,refresh}:{c:Catalog;scope:Scope;kind:Kind;team:Team;login:string;call:Requester;refresh:()=>void}){
 const [source,S]=useState(""),[pb,P]=useState(""),[failure,H]=useState(""),[busy,B]=useState(false),[msg,M]=useState(""),[pending,D]=useState<Draft>();
 const pendingRef=useRef<Draft|undefined>(undefined),inFlight=useRef(false),formRef=useRef<HTMLFormElement>(null);
 const mustReference=kind==="plan"||kind==="playbook";
 async function send(doc:Draft){
  pendingRef.current=doc;D(doc);B(true);M("");
  try{
   const r=await call<{id:string;received:number}>("records",doc);
   if(r.id!==doc.id||!r.received)throw Error();
   pendingRef.current=undefined;D(undefined);formRef.current?.reset();S("");P("");H("");M("Registro compartilhado e recebido pelo servidor. Revisão pendente.");refresh();
  }catch(e){
   if(e instanceof HttpError&&[409,413,422].includes(e.status)){pendingRef.current=undefined;D(undefined)}
   M(apiMessage(e)+(pendingRef.current?" Tente novamente com o mesmo identificador.":""))
  }finally{B(false);inFlight.current=false}
 }
 async function save(e:FormEvent<HTMLFormElement>){
  e.preventDefault();if(inFlight.current||pendingRef.current)return;inFlight.current=true;B(true);
  const fd=new FormData(e.currentTarget),read=(k:string)=>String(fd.get(k)||"").trim();
  try{
   const file=fd.get("photo"),attachment=file instanceof File&&file.size?file:null;
   if(attachment&&(attachment.size>6000000||!["image/jpeg","image/png","image/webp"].includes(attachment.type)))throw Error("photo");
   const fields=Object.fromEntries(fieldsets[kind].map(([k])=>[k,read(k)]));
   const ref=documentarySource(c,scope.family,source);
   if((source&&!ref)||(mustReference&&(!ref||!pb))||required[kind].some(k=>!fields[k]?.trim()))throw Error("fields");
   const doc:Draft={schema:"vcp3.mentor-shared.v1",id:crypto.randomUUID(),createdAt:new Date().toISOString(),kind,family:scope.family,asset:scope.asset,team,source:ref,relatedPlaybook:pb||null,relatedFailure:failure||null,fields,photo:attachment?await readPhoto(attachment):null};
   await send(doc)
  }catch{M("Confira os campos, os vínculos e a foto autorizada de até 6 MB.");B(false);inFlight.current=false}
 }
 return <section className="mentorPanel mentorDetail"><h3>Novo registro compartilhado</h3>
  <p>Autor autenticado: <b>{login}</b> · Turno declarado: {team}. Registra conhecimento e pendências, não procedimentos vigentes.</p>
  <form ref={formRef} onSubmit={save} className="mentorPanel"><fieldset disabled={busy||!!pending}>
   <legend>Informações do ativo {scope.asset}</legend>
   <label>Documento relacionado {mustReference?"(obrigatório)":"(opcional)"}<select required={mustReference} value={source} onChange={e=>S(e.target.value)}><option value="">Fonte não confirmada</option>{c.documents.filter(d=>documentarySource(c,scope.family,d.id)).map(d=><option key={d.id} value={d.id}>{d.code||d.id} · Rev. {d.revision||"pendente"} · {d.title}</option>)}</select></label>
   <label>Playbook relacionado {mustReference?"(obrigatório)":"(opcional)"}<select required={mustReference} value={pb} onChange={e=>P(e.target.value)}><option value="">Sem vínculo</option>{playbooks(c,scope.family).map(x=><option key={x.id} value={playbookId(x)}>{x.id} · {x.tarefa}</option>)}</select></label>
   <label>Hipótese relacionada (opcional)<select value={failure} onChange={e=>H(e.target.value)}><option value="">Sem vínculo</option>{candidates(c,scope.family,"").map(x=><option key={x.id} value={x.id}>{x.sintoma}</option>)}</select></label>
   {fieldsets[kind].map(([key,label])=><label key={key}>{label}{key==="cadence"?<select name={key} required><option value="">Selecione a frequência documentada</option>{cadences.map(([value,text])=><option key={value} value={value}>{text}</option>)}</select>:key==="anchor"?<input name={key} type="date" required/>:<textarea name={key} required={required[kind].includes(key)} maxLength={4000} rows={2}/>}</label>)}
   <label>Foto autorizada (opcional)<input name="photo" type="file" accept="image/png,image/jpeg,image/webp"/></label>
   <button className="primary" type="submit" disabled={busy||!!pending}>Enviar para revisão</button>
  </fieldset></form>
  {!!pending&&<button disabled={busy} onClick={()=>{if(!inFlight.current&&pendingRef.current){inFlight.current=true;void send(pendingRef.current)}}}>Reenviar mesmo registro</button>}
  <p role="status">{busy?"Aguardando confirmação do servidor…":msg}</p>
 </section>
}

function SharedItem({row,scope,login,call,refresh}:{row:RecordView;scope:Scope;login:string;call:Requester;refresh:()=>void}){
 const [photo,P]=useState<string>(),[message,M]=useState(""),[busy,B]=useState(false),[note,N]=useState(""),[retry,R]=useState<{id:string;record:string;action:Action;note:string}>(),[through,T]=useState(""),[dates,D]=useState<{id:string;due:string;state:string}[]|null>(null);
 const block=useRef(false),opened=useRef(false);
 const review=scope.review&&row.state==="PENDENTE"&&row.author!==login;
 const receive=scope.receive&&row.state==="REVISADO"&&row.kind==="handover"&&row.author!==login;
 async function event(action:Action){
  if(block.current||!note.trim()&&!retry)return;
  const payload=retry||{id:crypto.randomUUID(),record:row.id,action,note:note.trim()};
  block.current=true;B(true);R(payload);M("");
  try{await call("events",payload);R(undefined);N("");M("Evento registrado no servidor.");refresh()}
  catch(e){if(e instanceof HttpError&&[409,422,404].includes(e.status)){R(undefined);if(e.status===409)refresh()}M(apiMessage(e))}
  finally{B(false);block.current=false}
 }
 async function loadPhoto(){
  try{const d=await call<RecordView>("detail?id="+encodeURIComponent(row.id));if(opened.current)P(d.photo?.content)}catch(e){M(apiMessage(e))}
 }
 async function preview(){
  D(null);M("");
  try{const result=await call<{items:{id:string;due:string;state:string}[]}>("preview?"+new URLSearchParams({id:row.id,through}));if(opened.current)D(result.items)}
  catch(e){M(apiMessage(e))}
 }
 return <details className="mentorDetail" onToggle={e=>{opened.current=e.currentTarget.open;if(!opened.current){P(undefined);D(null);M("")}}}>
  <summary>{row.fields.title||row.fields.parameter||row.fields.period||row.relatedPlaybook||row.kind} · {states[row.state]}</summary>
  <p>{row.asset} · {row.team} · {row.author} · enviado em {displayTime(row.received)}</p>
  <small>ID {row.id} · Relato de {new Date(row.createdAt).toLocaleString("pt-BR")}</small>
  <dl>{fieldsets[row.kind].filter(([key])=>row.fields[key]).map(([key,label])=><div key={key}><dt>{label}</dt><dd>{row.fields[key]}</dd></div>)}</dl>
  <div><p>Fonte: {row.source?row.source.id+" · Rev. "+(row.source.revision||"pendente")+" · "+(row.source.date||"data pendente"):"não confirmada"}</p>
   <small>{row.source&&<>SHA-256: {row.source.sha256} · </>}{row.referenceCurrent===false?"Vínculo alterado/revogado/indisponível no catálogo atual. Mantido apenas para histórico.":row.referenceCurrent?"Identidade da referência confere no catálogo atual; vigência e aplicabilidade local não comprovadas.":"Sem referência vinculada."}</small>
   {row.source&&row.referenceCurrent&&<a className="technicalLink" href={path("document",row.source.id)}>Consultar fonte</a>}
   <p>Playbook: {row.relatedPlaybook||"—"} · Hipótese: {row.relatedFailure||"—"}</p>
  </div>
  {row.photo&&<><p>Foto registrada · {row.photo.mime} · {row.photo.size} bytes</p><small>SHA-256: {row.photo.sha256}</small>{photo?<img className="mentorSharedPhoto" src={photo} alt="Evidência anexada ao registro"/>:<button onClick={()=>void loadPhoto()}>Consultar foto autorizada</button>}</>}
  <h4>Histórico de revisão</h4>
  {row.events.length?row.events.map(e=><div key={e.id} className="mentorEvent"><b>{actionLabels[e.action]} · {e.author}</b><small>{displayTime(e.at)}</small><p>{e.note}</p></div>):<Empty>Sem revisão registrada.</Empty>}
  {row.state==="RECEBIDO"&&<p>Confirma recebimento da comunicação; não confirma resolução da pendência.</p>}
  {row.state==="DEVOLVIDO"&&<p>O original foi preservado. Crie novo registro, incluindo este ID na evidência, se precisar corrigir.</p>}
  {(review||receive)&&<div className="mentorPanel"><label>{receive?"Observação de recebimento":"Justificativa da curadoria / referências e lacunas"}<textarea rows={2} maxLength={2000} value={note} disabled={!!retry||busy} onChange={e=>N(e.target.value)}/></label>
   {retry?<button disabled={busy} onClick={()=>void event(retry.action)}>Reenviar mesmo evento</button>:<div className="mentorModes">{review&&<><button disabled={busy||!note.trim()||row.referenceCurrent===false} onClick={()=>void event("review")}>Registrar revisão</button><button disabled={busy||!note.trim()} onClick={()=>void event("return")}>Devolver com pendências</button></>}{receive&&<button disabled={busy||!note.trim()} onClick={()=>void event("receive")}>Confirmar recebimento</button>}</div>}
  </div>}
  {row.kind==="plan"&&row.state==="REVISADO"&&row.referenceCurrent===true&&<div className="mentorPanel"><h4>Prévia do calendário</h4><p>Datas calculadas a partir da âncora e frequência informadas. Não agenda nem autoriza serviços; máximo de 366 dias desde a âncora.</p><label>Até a data<input type="date" value={through} min={row.fields.anchor} onChange={e=>{T(e.target.value);D(null)}}/></label><button disabled={!through} onClick={()=>void preview()}>Calcular propostas de vencimento</button>{dates&&<><p>{dates.length} datas propostas · nenhuma OS emitida.</p><ul className="mentorDates">{dates.map(d=><li key={d.id}>{d.due} · Pendente</li>)}</ul></>}</div>}
  <p role="status">{message}</p>
 </details>
}

function ScopeWork({c,scope,kind,team,login,call}:{c:Catalog;scope:Scope;kind:Kind;team:Team;login:string;call:Requester}){
 const [page,P]=useState<Page>(),[busy,B]=useState(false),[error,E]=useState("");
 const serial=useRef(0);
 async function load(cursor?:number){
  const n=++serial.current;B(true);E("");
  if(!cursor)P(undefined);
  try{const data=await call<Page>("records?"+query(scope,kind,cursor));if(serial.current===n)P(old=>cursor&&old?{items:[...old.items,...data.items],next:data.next}:data)}
  catch(e){if(serial.current===n){P(undefined);E(apiMessage(e))}}
  finally{if(serial.current===n)B(false)}
 }
 useEffect(()=>{void load();return()=>{serial.current++}},[]);
 return <div className="mentorPanel"><a className="contextRow" href={path("equipment",scope.family)}><MachineThumb id={scope.family}/>{display(scope.family)} · {scope.asset}</a>
  <p>Permissões neste ativo: leitura{scope.write?", envio":""}{scope.review?", revisão":""}{scope.receive?", recebimento":""}.</p>
  {scope.write?<CreateRecord key={scopeKey(scope)+kind} c={c} scope={scope} kind={kind} team={team} login={login} call={call} refresh={()=>void load()}/>:<p className="notice">Sem permissão de envio neste recurso.</p>}
  <div className="mentorModes"><h3>Registros compartilhados · {titles[kind]}</h3><button onClick={()=>void load()} disabled={busy}><RefreshCw size={18}/> Atualizar registros</button></div>
  {busy&&<p role="status">Consultando servidor…</p>}{error&&<p role="alert">{error}</p>}
  {page?.items.length===0&&<Empty>Nenhum registro neste ativo e módulo.</Empty>}
  {page?.items.map(row=><SharedItem key={row.id+row.state} row={row} scope={scope} login={login} call={call} refresh={()=>void load()}/>)}
  {page?.next&&<button disabled={busy} onClick={()=>void load(page.next!)}>Carregar anteriores</button>}
 </div>
}

export function MentorWorkspace({c,team,initial}:{c:Catalog;team:Team;initial:string}){
 const [session,S]=useState<Session>(),[notice,N]=useState(""),[busy,B]=useState(false),[selected,G]=useState(""),[kind,K]=useState<Kind>("handover");
 const generation=useRef(0);
 function exit(message="Sessão encerrada. Os registros enviados continuam no servidor."){generation.current++;S(undefined);G("");N(message)}
 async function login(e:FormEvent<HTMLFormElement>){
  e.preventDefault();const form=e.currentTarget,token=String(new FormData(form).get("mentorAccess")||"").trim();form.reset();B(true);const seq=++generation.current;
  try{
   if(!isSecureContext||!navigator.onLine)throw Error();
   const me=await request<Identity>(token,"scopes");
   if(seq!==generation.current)return;
   N("");S({...me,token,expires:Math.min(me.expires,Date.now()/1000+8*3600)});
   const matching=me.scopes.filter(s=>s.family===initial);if(matching.length===1)G(scopeKey(matching[0]));
  }catch{if(seq===generation.current)N("Acesso indisponível. Confira a chave, HTTPS e rede interna.")}
  finally{B(false)}
 }
 useEffect(()=>{
  if(!session)return;
  let idle:number;
  const reset=()=>{clearTimeout(idle);idle=window.setTimeout(()=>exit("Sessão encerrada por inatividade."),15*60*1000)};
  const expiry=window.setTimeout(()=>exit("Sessão expirada."),Math.max(0,session.expires*1000-Date.now()));
  const offline=()=>exit("Sem conexão. O Mentor compartilhado não guarda registros nem rascunhos no dispositivo. Reconecte e confira os envios.");
  const heartbeat=window.setInterval(async()=>{
   const seq=generation.current;
   try{
    const me=await request<Identity>(session.token,"scopes");
    if(seq!==generation.current)return;
    S(old=>old?{...old,...me,expires:Math.min(old.expires,me.expires)}:undefined)
   }catch{if(seq===generation.current)exit("Não foi possível confirmar o acesso. Entre novamente.")}
  },30000);
  window.addEventListener("offline",offline);window.addEventListener("pointerdown",reset);window.addEventListener("keydown",reset);reset();
  return()=>{clearInterval(heartbeat);clearTimeout(expiry);clearTimeout(idle);window.removeEventListener("offline",offline);window.removeEventListener("pointerdown",reset);window.removeEventListener("keydown",reset)}
 },[session?.token,session?.expires]);
 if(!privateMode())return <section className="sheet pad mentorPanel"><h2><LockKeyhole/> Curadoria compartilhada</h2><p>Disponível somente no servidor privado autorizado. Esta edição não transmite registros corporativos. Continue usando rascunhos locais em dispositivo autorizado.</p><a href={path("mentor",initial||"all","lesson")}>Voltar às lições locais</a></section>;
 if(!session)return <section className="sheet pad mentorPanel"><h2><Cloud/> Mentor compartilhado</h2><p>Use sua chave individual do piloto privado. Acesso negado por padrão; um administrador autorizado deve conceder a família e a tag específicas.</p><form onSubmit={login} className="mentorPanel"><label>Chave individual<input name="mentorAccess" type="password" required maxLength={90} autoComplete="off"/></label><button className="primary" disabled={busy}>Acessar curadoria</button></form><p role="alert">{notice}</p><small>Não é SSO corporativo. Não usa o turno como autenticação. Esta área exige rede e não salva conteúdo privado no navegador.</small></section>;
 const scope=session.scopes.find(s=>scopeKey(s)===selected);
 const call:Requester=async<T,>(route:string,body?:unknown)=>{
  try{return await request<T>(session.token,route,body)}
  catch(e){if(e instanceof HttpError&&[401,403,404].includes(e.status))exit("Acesso, permissão ou registro indisponível. Entre novamente.");throw e}
 };
 return <section className="sheet pad mentorPanel"><h2>Curadoria compartilhada</h2><p>{session.login} · {session.role==="tecnico"?"Técnico":"Consulta"} · turno declarado {team}</p><button onClick={()=>exit()}><LogOut size={18}/> Encerrar sessão</button>
  <p className="notice">Revisão de registro, não homologação de procedimento, liberação de máquina ou confirmação de causa. Recebimento não encerra uma OS. Use o canal oficial para riscos; nunca aguarde este fluxo.</p>
  {!session.scopes.length?<Empty>Nenhum ativo concedido a esta conta. Solicite autorização ao responsável do piloto.</Empty>:<><label>Ativo autorizado<select value={scope?selected:""} onChange={e=>G(e.target.value)}><option value="">Selecione uma tag concedida</option>{session.scopes.map(s=><option key={scopeKey(s)} value={scopeKey(s)}>{display(s.family)} · {s.asset}</option>)}</select></label>
   <label>Módulo compartilhado<select value={kind} onChange={e=>K(e.target.value as Kind)}>{kinds.map(k=><option value={k} key={k}>{titles[k]}</option>)}</select></label>
   {scope&&<ScopeWork key={scopeKey(scope)+kind+String(scope.write)+String(scope.review)+String(scope.receive)} scope={scope} c={c} kind={kind} team={team} login={session.login} call={call}/>}</>}
 </section>
}
