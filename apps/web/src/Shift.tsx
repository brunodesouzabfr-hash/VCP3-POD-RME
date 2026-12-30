import {Access,type Journal} from "./Shared";
import {useEffect,useState,type FormEvent} from "react";
import {ClipboardCheck,Camera,History,ShieldAlert,Wrench} from "lucide-react";
import {MachineThumb} from "./common";
import {display,path,type Catalog} from "./model";
import {eligibleReferences} from "./technical";
import {serviceCategories,errorCategories,risks,outcomes,auditTitle,candidateId,type Audit} from "./maintenance";
import "./shift.css";

export type Team="BLUE"|"RED";
const key="pod-shift-v1", guide="pod-guide-v1";
export function currentTeam():Team|null {
  try {
    const session=JSON.parse(sessionStorage.getItem(key)||"null");
    if(["BLUE","RED"].includes(session?.team)) return session.team;
  } catch {}
  return null;
}

export function ShiftGate({choose,manual}:{choose:(team:Team)=>void,manual:boolean}){
  const [skip,setSkip]=useState(()=>localStorage.getItem(guide)==="yes");
  const [show,setShow]=useState(manual||!skip);
  return <div className="shiftGate" role="dialog" aria-modal="true" aria-labelledby="shiftTitle">
    <section>
      <small>VCP3 · POD / RME</small>
      <h1 id="shiftTitle">Qual é o seu turno?</h1>
      <p>Confirme a equipe para abrir a sessão.</p>
      <div className="teamChoices">{(["BLUE","RED"] as const).map(team=>
        <button key={team} autoFocus={team==="BLUE"} data-team={team} onClick={()=>{
          try{sessionStorage.setItem(key,JSON.stringify({team}));localStorage.setItem(guide,skip?"yes":"no")}catch{}
          choose(team)
        }}>{team}</button>)}</div>
      {show?<><h2>Ao chegar · ronda diária</h2>
        <ol><li>Receba as pendências e confira bloqueios, responsável e revisão da rotina.</li>
        <li>Em área segura, identifique cada ativo. Observe proteções, alarmes e sinais de vazamento sem intervir.</li>
        <li>Abra Ronda. Anote desvios e comunique o líder pelo canal oficial. Registre a correção separadamente.</li></ol>
        <label><input type="checkbox" checked={skip} onChange={e=>setSkip(e.target.checked)}/>Não mostrar novamente o guia</label>
        <small>A escolha do turno continua obrigatória. Toque na equipe no topo para trocar ou rever o guia.</small></>:
        <button onClick={()=>setShow(true)}>Rever guia de chegada</button>}
    </section>
  </div>
}

const points:Record<string,string>={
 VAREO:"Há sinais externos de cola derramada ou alerta térmico?",
 TITAN:"Há aviso de proteção, faca ou prensa na interface?",
 INFINITRIM:"Há alerta de proteção ou acúmulo visível na saída?",
 KOMFI:"Há alerta de pressão, temperatura ou sobreposição?",
 CANON:"Há mensagem de atolamento, serviço ou ventilação obstruída?",
 SMIPACK:"Há alarme ou dano visível na área de selagem?",
 ROBATECH:"Há alarme de zona ou cola aparente nas conexões?",
 ESTA:"Há aviso de filtro ou dispersão visível de pó?",
 GEBHARDT:"Há alarme ou condição externa anormal no transportador?",
 DESTACKER:"Há alarme ou condição externa anormal no Destacker?",
 NBD:"Há condição externa anormal na movimentação?",
 STACKER:"Há condição externa anormal na movimentação?",
 AGUIA:"Há condição externa anormal?",
 BUILDING:"Há condição externa anormal?",
 HUNKELER:"Há condição externa anormal?",
 MOTOR:"Há condição externa anormal?",
 MM_PAINEL:"Há alerta ou condição externa anormal?"
};
export const roundQuestions=(machine:string)=>["Há pendência de segurança, bloqueio ou falta de passagem de turno?", "Há proteção ausente, alarme ativo ou anomalia externa?", points[machine]||"Há condição externa anormal?"];
export type Entry={
 id:string;team:Team;time:string;machine:string;asset:string;author:string;source:string;
 answers:{question:string;answer:string}[];incident:boolean;code:string;description:string;
 correction:string;before:string[];after:string[];version:1;review:"PENDENTE";audit?:Audit;
};
export async function journal<T>(mode:IDBTransactionMode,action:(store:IDBObjectStore)=>IDBRequest<T>){
 const db=await new Promise<IDBDatabase>((resolve,reject)=>{
   const req=indexedDB.open("vcp3-local-shift",1);
   req.onupgradeneeded=()=>req.result.createObjectStore("entries",{keyPath:"id"});
   req.onsuccess=()=>resolve(req.result);
   req.onerror=()=>reject(req.error);
 });
 try{return await new Promise<T>((resolve,reject)=>{
   const tx=db.transaction("entries",mode), req=action(tx.objectStore("entries"));
   tx.oncomplete=()=>resolve(req.result);
   tx.onabort=()=>reject(tx.error);
 })}finally{db.close()}
}
export async function photos(data:FormData,key:string){
 const files=data.getAll(key).filter((f):f is File=>f instanceof File && f.size>0);
 if(files.length>3 || files.some(f=>f.size>6000000||!/^image\/(png|jpeg|webp)$/i.test(f.type)))throw Error("photos");
 return Promise.all(files.map(f=>new Promise<string>((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=()=>resolve(String(reader.result));reader.onerror=reject;reader.readAsDataURL(f)
 })));
}
function download(entry:Entry){
 const url=URL.createObjectURL(new Blob([JSON.stringify(entry)],{type:"application/json"}));
 const link=document.createElement("a");link.href=url;link.download="ronda-"+entry.id+".json";link.click();
 setTimeout(()=>URL.revokeObjectURL(url),10000)
}
export function Rounds({team,initial,initialIncident=false,initialService,c}:{team:Team;initial?:string;initialIncident?:boolean;initialService?:string;c?:Catalog}){
 return <Access key={team}>{(journal,panel)=><RoundForm team={team} shared={journal} panel={panel} initial={initial} initialIncident={initialIncident} initialService={initialService} c={c}/>}</Access>
}
function RoundForm({team,shared,panel,initial,initialIncident,initialService,c}:{team:Team;shared?:Journal;panel?:(machine:string)=>React.ReactNode;initial?:string;initialIncident:boolean;initialService?:string;c?:Catalog}){
 const [machine,select]=useState(initial?Object.hasOwn(points,initial)?initial:"":"VAREO");
 const [mode,setMode]=useState<"round"|"error"|"service">(initialService?"service":initialIncident?"error":"round");
 const [candidate,setCandidate]=useState(initialService?.split(":")[1]||"");
 const routine=c?.checks?.find(x=>x.id===candidate&&x.asset_familia===machine&&candidateId(x.id));
 const incident=mode==="error", service=mode==="service";
 const sourceRef=routine&&c?eligibleReferences(c,machine,routine.referencias_locais)[0]:undefined;
 const routineSource=routine?("Proposta "+routine.id+(sourceRef?" · "+(sourceRef.doc.code||sourceRef.doc.id)+" · Rev. "+(sourceRef.doc.revision||"pendente")+" · "+(sourceRef.doc.date||"data pendente"):"")+" — validação pendente").slice(0,200):"";
 const structured=incident||service;
 const [rows,setRows]=useState<Entry[]>([]),[answers,setAnswers]=useState<string[]>([]);
 const [detail,describe]=useState("");
 const [busy,saving]=useState(false),[message,notify]=useState("");
 const questions=roundQuestions(machine);
 const deviation=answers.some(v=>v==="Sim"||v==="Não sei");
 const problem=incident||(!structured&&deviation);
 useEffect(()=>{if(!shared)journal("readonly",s=>s.getAll()).then(setRows).catch(()=>notify("Histórico local indisponível. Use o canal oficial."))},[]);
 async function submit(event:FormEvent<HTMLFormElement>){
  event.preventDefault();
  if(busy||shared?.readonly)return;
  const form=event.currentTarget,data=new FormData(form);
  const read=(k:string)=>String(data.get(k)||"").trim();
  if(!machine||!read("author")||!read("asset")||(!structured&&!read("source"))||((problem||service)&&!read("description")))return notify("Preencha os campos obrigatórios sem usar apenas espaços.");
  saving(true);
  try{
   const entry:Entry={id:crypto.randomUUID(),team,time:new Date().toISOString(),machine,
    asset:read("asset").toUpperCase(),author:read("author"),source:read("source")||(routineSource||"Observação direta — fonte documental não confirmada"),
    answers:structured?[]:questions.map((question,i)=>({question,answer:answers[i]})),
    incident:problem,code:read("code").toUpperCase(),description:read("description"),
    correction:read("correction"),before:await photos(data,"before"),after:await photos(data,"after"),version:1,review:"PENDENTE"};
   if(structured){
    const risk=read("risk"),outcome=read("outcome"),category=read("category");
    if(!(risks as readonly string[]).includes(risk)||!(outcomes as readonly string[]).includes(outcome)||!((service?serviceCategories:errorCategories) as readonly string[]).includes(category))return notify("Selecione categoria, risco e situação.");
    if(outcome===outcomes[1]&&!entry.correction)return notify("Descreva a correção relatada.");
    entry.audit={kind:service?"service":"error",category,risk:risk as Audit["risk"],outcome:outcome as Audit["outcome"],candidate:service&&routine?routine.id:""};
    if(service)entry.incident=risk===risks[0];
   }
   if(entry.after.length&&!entry.correction)return notify("Descreva a correção da foto.");
   if(shared)await shared.enqueue(entry);
   else await journal("readwrite",s=>s.add(entry));
   if(!shared)setRows(old=>[entry,...old]);form.reset();describe("");setAnswers([]);
   notify(shared?"Registro aceito na fila. Confira o histórico e a sincronização.":"Registro salvo neste aparelho. Revisão pendente.");
  }catch(error){notify(error instanceof Error && error.message==="photos"?"Use até 3 fotos JPEG, PNG ou WebP de até 6 MB por campo.":"Não foi possível salvar. Confira o espaço local e use o canal oficial.")}
  finally{saving(false)}
 }
 const history=rows.filter(r=>r.machine===machine).sort((a,b)=>b.time.localeCompare(a.time));
 return <div className="rounds">
  <section><h1>Ronda diária · {team}</h1>
   <p className="caution"><ShieldAlert/>Somente observação em área segura. Em desvio ou dúvida, não libere a partida. Acione a liderança. Siga o VSOP vigente, LOTO, EPI e permissões locais.</p>
   <label>Equipamento<select value={machine} disabled={busy} onChange={e=>{select(e.target.value);setCandidate("");describe("");setAnswers([]);notify("")}}>
    <option value="" disabled>Selecione a máquina</option>{Object.keys(points).map(id=><option key={id} value={id}>{display(id)}</option>)}</select></label>
   {machine&&<a href={path("equipment",machine)}><MachineThumb id={machine}/>Consultar ficha · {display(machine)}</a>}
   {!shared?.readonly&&<><div className="teamChoices journalModes">{([["round","Ronda",ClipboardCheck],["error","Novo erro",Camera],["service","Serviço",Wrench]] as const).map(([m,label,Icon])=><button key={m} disabled={busy} aria-pressed={mode===m} onClick={()=>{setMode(m);setCandidate("");describe("");setAnswers([]);notify("")}}><Icon/>{label}</button>)}</div>
   {structured&&<><h2>{service?"Registrar serviço de manutenção":"Auditoria de erro simples"}</h2>{machine&&<a href={path(service?"maintenance":"solutions",machine)}>{service?"Consultar rotinas e VSOPs":"Consultar sintomas e VSOPs desta máquina"}</a>}</>}
   {routine&&service&&<p className="notice">Rotina vinculada: {routine.id} · {routine.tarefa}. Proposta, não autorizada para execução.</p>}
   <form key={machine+mode} onSubmit={submit}>
    <label>Identificação do ativo<input name="asset" required maxLength={80}/></label>
    <label>Responsável<input name="author" required maxLength={90} readOnly={!!shared} defaultValue={shared?.login}/></label>
    {structured&&<fieldset className="auditFields"><legend>Classificação do relato</legend>
    <label>Categoria<select name="category" required defaultValue=""><option value="" disabled>Selecione a categoria</option>{(service?serviceCategories:errorCategories).map(x=><option key={x}>{x}</option>)}</select></label>
    <label>Risco ou dúvida de segurança<select name="risk" required defaultValue=""><option value="" disabled>Selecione o relato de risco</option>{risks.map(x=><option key={x}>{x}</option>)}</select></label>
    <label>Situação relatada<select name="outcome" required defaultValue={outcomes[0]}>{outcomes.map(x=><option key={x}>{x}</option>)}</select></label>
    <small>Nenhuma opção comprova condição segura ou retorno autorizado.</small>
    </fieldset>}
    <label>Fonte e revisão ou referência da observação{structured?" (opcional)":""}<input name="source" required={!structured} maxLength={200}/></label>
    {!structured&&questions.map((q,i)=><fieldset key={q}><legend>{q}</legend>{["Não","Sim","Não sei"].map(v=>
     <label key={v}><input type="radio" required name={"point"+i} checked={answers[i]===v} onChange={()=>setAnswers(old=>{const a=old.slice();a[i]=v;return a})}/>{v}</label>)}</fieldset>)}
    {(problem||service)&&<>{problem&&<strong role="alert">Desvio em análise · escale pelo canal oficial</strong>}
     <label>Código exibido, se houver<input name="code" maxLength={100}/></label></>}
    {incident&&c?.failures?.some(f=>f.asset_familia===machine)&&<details><summary>Sintomas já catalogados (opcional)</summary>
     <p>Selecione para preencher a descrição observada, não a causa.</p>
     {c.failures.filter(f=>f.asset_familia===machine).map(f=><div key={f.id}><button type="button" onClick={()=>describe(f.sintoma)} disabled={busy}>{f.sintoma}</button><a href={path("failure",f.id)}>Ver hipótese e fonte</a></div>)}
    </details>}
    <label>{service?"Descreva o serviço solicitado ou realizado":problem?"Explique o erro ou a dúvida":"Observações opcionais"}<textarea key={String(problem)} value={detail} onChange={e=>describe(e.target.value)} name="description" maxLength={8000} required={problem||service}/></label>
    <label>Fotos da condição ou erro<input type="file" name="before" multiple accept="image/jpeg,image/png,image/webp"/></label>
    {(problem||service)&&<><label>Correção observada e resultado, se houver<textarea name="correction" maxLength={8000}/></label>
     <label>Fotos da correção<input type="file" name="after" multiple accept="image/jpeg,image/png,image/webp"/></label></>}
    <p>Até 3 imagens de 6 MB por campo. Use apenas evidências autorizadas, sem dados pessoais. {shared?"Ao salvar, você compartilha o relato e as fotos com os usuários autorizados. Não limpe o navegador com envios pendentes.":"Dados locais acessíveis neste perfil, sem sincronização. Limpar o navegador pode apagá-los."}</p>
    <button disabled={busy||!machine}>{busy?"Salvando…":shared?"Salvar e sincronizar":"Salvar neste aparelho"}</button>
   </form><p role="status">{message}</p></>}
  </section>
  {panel?(machine?panel(machine):null):<section><h2><History/> Histórico local</h2><p>Por máquina, incluindo os dois turnos. Contagem por ativo e código ou categoria sem código. Relatos aguardam revisão humana e não são instruções.</p>
  {!history.length&&<p>Nenhum registro local desta máquina.</p>}
  {history.map(r=><details key={r.id}><summary>{r.team} · {r.asset} · {auditTitle(r.audit)||(r.incident?"Desvio":"Ronda")} {r.code} · {new Date(r.time).toLocaleString("pt-BR")}</summary>
    <p>{r.author} · {r.source} · Revisão pendente</p>
    {r.audit&&<p>{r.audit.category} · {r.audit.risk} · {r.audit.outcome}{r.audit.candidate&&" · "+r.audit.candidate}</p>}
    {r.incident&&r.audit?.kind!=="service"&&r.code&&<b>{history.filter(x=>x.incident&&x.audit?.kind!=="service"&&x.asset===r.asset&&x.code===r.code).length} relato(s) com este código no ativo</b>}
    {r.audit?.kind==="error"&&!r.code&&<b>{history.filter(x=>x.asset===r.asset&&!x.code&&x.audit?.kind==="error"&&x.audit.category===r.audit?.category).length} relato(s) nesta categoria sem código (não comprova mesma causa)</b>}
    {r.answers.map(a=><p key={a.question}>{a.question} {a.answer}</p>)}
    <p>{r.description}</p>{r.before.map((src,i)=><img key={i} src={src} alt="Condição observada"/>)}
    {r.correction&&<p>Correção relatada · {r.correction}</p>}{r.after.map((src,i)=><img key={i} src={src} alt="Após correção"/>)}
    <button onClick={()=>download(r)}>Exportar JSON com fotos</button>
  </details>)}</section>}
 </div>
}
