import {useEffect,useState} from "react";
import {Activity,ClipboardCheck,Wrench,BookOpen,ArrowRightLeft,ChevronRight,ArrowLeft,ShieldAlert} from "lucide-react";
import {type Catalog,type Failure,type MaintenanceCheck,display,path,get,isHistorical,format} from "./model";
import {MachineThumb} from "./common";
import {eligibleReferences} from "./technical";
import {EvidenceCard} from "./TechnicalCenter";
import {GuidedRecord,type RecordMode,type RecordSeed} from "./GuideRecord";
import {risks} from "./maintenance";
import {privateMode,validDraft,type MentorDraft} from "./mentor";
import {addDraft} from "./mentorStore";
import type {Team} from "./Shift";
type Task="fault"|"round"|"service"|"learn"|"handover";
const goals=[["fault","Resolver uma falha","Sintoma ou código → fonte → registro",Activity],["round","Fazer a ronda","Responda três perguntas por ativo",ClipboardCheck],["service","Consultar manutenção","Rotinas e registro do serviço",Wrench],["learn","Aprender ou consultar","VSOP, componentes e trilhas",BookOpen],["handover","Passar o turno","Consultar e comunicar pendências",ArrowRightLeft]] as const;
function isTask(v?:string):v is Task{return goals.some(g=>g[0]===v)}
export function Guide({c,team,initialFamily,initialTask}:{c:Catalog;team:Team;initialFamily?:string;initialTask?:string}){
 const [task,T]=useState<Task|undefined>(isTask(initialTask)?initialTask:undefined);
 const [family,G]=useState(c.equipment.some(e=>e.id===initialFamily)?initialFamily||"":"");
 const [reset,K]=useState(0);
 const machine=c.equipment.find(e=>e.id===family);
 const title=goals.find(g=>g[0]===task)?.[1];
 function choose(t:Task){T(t);K(x=>x+1)}
 return <div className="guide">
  {!task?<><header className="guideHero"><h1>O que você precisa fazer?</h1><p>Escolha uma ação. O aplicativo indica a próxima etapa.</p>{machine&&<div className="guideSelected"><MachineThumb id={family}/>{display(family)} <button onClick={()=>G("")}>Trocar máquina</button></div>}</header>
   <div className="guideGoals">{goals.map(([id,label,desc,Icon])=><button key={id} onClick={()=>choose(id)}><span className="guideIcon"><Icon/></span><span><strong>{label}</strong><small>{desc}</small></span><ChevronRight/></button>)}</div>
   <details className="guideHelp"><summary>Como usar o VCP3</summary><ol><li>Escolha o objetivo e a máquina.</li><li>Responda às perguntas ou selecione uma informação.</li><li>Confira a fonte e registre o que foi observado.</li></ol><p>O app não autoriza intervenção, partida ou fechamento de OS. Consulte o procedimento vigente e as permissões locais.</p></details>
   <a className="secondary" href={path("menu")}>Ver recursos e acervo completo</a></>:<>
   <div className="guideContext"><button className="guideBack" onClick={()=>{if(family)G("");else T(undefined)}}><ArrowLeft size={18}/> {family?"Trocar máquina":"Escolher outra ação"}</button><small>{title}</small></div>
   {!machine?<section className="guidePanel"><header className="guideProgress"><span>Identificar equipamento</span><progress max={2} value={1}/></header><h2>Qual é a máquina?</h2><p>Selecione a família. A identificação da unidade será solicitada no registro.</p><div className="guideMachines">{c.equipment.map(e=><button key={e.id} onClick={()=>G(e.id)}><MachineThumb id={e.id}/><span>{display(e.id)}<small>{e.fabricante}</small></span><ChevronRight size={18}/></button>)}</div></section>:<>
   <div className="guideSelected"><MachineThumb id={family}/><span><strong>{display(family)}</strong><small>Família · confira a unidade física</small></span></div>
   <div key={task+family+reset}>
    {task==="fault"?<FaultFlow c={c} family={family} team={team}/>:task==="round"?<GuidedRecord mode="round" family={family} team={team}/>:task==="service"?<ServiceFlow c={c} family={family} team={team}/>:task==="learn"?<LearnFlow c={c} family={family}/>:<HandoverFlow c={c} family={family} team={team}/>}
   </div></>}
  </>}
 </div>
}
function SourceStep({c,family,refs}:{c:Catalog;family:string;refs:Failure["referencias_locais"]}){
 const items=[...new Map(eligibleReferences(c,family,refs).map(x=>[x.doc.id+"/"+x.chunk,x])).values()];
 const [index,I]=useState(0);const r=items[index];
 return r?<><p>Fonte {index+1} de {items.length}. Confirme revisão e aplicabilidade antes de qualquer intervenção.</p><EvidenceCard key={r.doc.id+r.chunk} c={c} family={family} docId={r.doc.id} chunkId={r.chunk}/>{items.length>1&&<div className="guideActions"><button disabled={!index} onClick={()=>I(index-1)}>Fonte anterior</button><button disabled={index===items.length-1} onClick={()=>I(index+1)}>Próxima fonte</button></div>}</>:<p className="notice">Fonte específica ausente. Solicite o VSOP vigente e escale. Não há procedimento autorizado nesta consulta.</p>
}
function FaultFlow({c,family,team}:{c:Catalog;family:string;team:Team}){
 const [step,S]=useState(0),[row,R]=useState<Failure>(),[detail,D]=useState<Failure>(),[error,E]=useState(""),[search,Q]=useState(""),[code,C]=useState(""),[seed,Seed]=useState<RecordSeed>();
 useEffect(()=>{if(!row)return;let alive=true;D(undefined);E("");get<Failure>("failure/"+encodeURIComponent(row.id)).then(f=>{if(alive&&f.id===row.id&&f.asset_familia===family)D(f);else if(alive)E("Referência incompatível.")}).catch(()=>{if(alive)E("Fonte indisponível.")});return()=>{alive=false}},[row,family]);
 const available=c.failures.filter(f=>f.asset_familia===family);
 const visible=available.filter(f=>!search||[f.sintoma,f.codigo_alarme_literal||""].some(s=>s.toLocaleLowerCase().includes(search.toLocaleLowerCase())));
 function register(risk:typeof risks[number],known=false){Seed({mode:"error",family,team,risk,description:known?row?.sintoma:undefined,code:known?code:undefined,source:known&&row?"Catálogo de hipóteses "+row.id+" — validação pendente":undefined})}
 if(seed)return <><GuidedRecord {...seed}/><button className="guideBack" onClick={()=>Seed(undefined)}>‹ Voltar à consulta</button></>;
 return <section className="guidePanel"><header className="guideProgress"><span>Diagnóstico · etapa {Math.min(step+1,4)} de 4</span><progress max={4} value={Math.min(step+1,4)}/></header>
  {step===0?<><h2>Há risco ou dúvida de segurança?</h2><p>Responda pelo que já conhece. Não investigue junto a partes móveis.</p><div className="guideChoices"><button onClick={()=>S(4)}>Risco ou dúvida</button><button onClick={()=>S(1)}>Nenhum risco relatado</button></div><small>Não é liberação de trabalho.</small></>:step===4?<><h2><ShieldAlert/> Interrompa a consulta de intervenção</h2><p role="alert">Use o canal oficial para escalonar. STOP ou IHM não substituem LOTO. Registre o risco sem necessidade de foto.</p><button className="primary" onClick={()=>register(risks[0])}>Registrar risco / dúvida</button></>:step===1?<><h2>O que você observou?</h2><p>Escolha o sintoma ou código literal. Não selecione um parecido se não tiver certeza.</p>{available.length>7&&<label>Filtrar lista (opcional)<input value={search} onChange={e=>Q(e.target.value)} placeholder="Sintoma ou código"/></label>}<div className="guideChoices">{visible.map(f=><div className="guideFault" key={f.id}><button onClick={()=>{R(f);C("");S(2)}}>{f.sintoma}</button>{f.codigo_alarme_literal&&<button className="secondary" onClick={()=>{R(f);C(f.codigo_alarme_literal!);S(2)}}>Código: {f.codigo_alarme_literal}</button>}</div>)}<button className="secondary" onClick={()=>{R(undefined);C("");S(3)}}>Outro / não encontrei</button></div></>:step===2?<><h2>{row?.sintoma}</h2>{detail?<><span className="guideStatus">Hipótese · não confirmada</span><p>{detail.hipoteses}</p><details><summary>Contexto da hipótese e evidência indicada</summary><p>{detail.evidencia_segura}</p><p>{detail.roteamento}</p></details><button className="primary" onClick={()=>S(3)}>Consultar VSOP relacionado</button></>:<p role="status">{error||"Carregando hipótese documental…"}</p>}{error&&<button className="primary" onClick={()=>S(3)}>Registrar lacuna</button>}</>:<>
  <h2>{detail?"Confira a fonte":"Sem correspondência comprovada"}</h2>{detail?<SourceStep c={c} family={family} refs={detail.referencias_locais}/>:<p>Não foi possível relacionar uma fonte específica. Registre o sintoma e escale sem presumir a causa.</p>}
  <button className="primary" onClick={()=>register(risks[1],!!row)}>Registrar ocorrência</button><small>O relato não confirma diagnóstico, correção nem autorização.</small></>}
  {step>0&&<button className="guideBack" onClick={()=>S(step===4?0:step===3&&!row?1:step-1)}>‹ Voltar uma etapa</button>}
 </section>
}
function ServiceFlow({c,family,team}:{c:Catalog;family:string;team:Team}){
 const [routine,R]=useState<MaintenanceCheck>(),[record,B]=useState(false);
 const checks=(c.checks||[]).filter(x=>x.asset_familia===family);
 if(record)return <GuidedRecord mode="service" family={family} team={team} routine={routine} description={routine?"Serviço consultado: "+routine.tarefa:undefined} source={routine?"Proposta "+routine.id+" — validação pendente":undefined}/>;
 return <section className="guidePanel">{routine?<><h2>{routine.tarefa}</h2><span className="guideStatus">Proposta · validação pendente</span><p>{routine.criterio_de_registro}</p><p>Periodicidade: {routine.periodicidade} · {routine.frequencia_origem}</p><SourceStep c={c} family={family} refs={routine.referencias_locais}/><button className="primary" onClick={()=>B(true)}>Registrar serviço relatado</button><button className="guideBack" onClick={()=>R(undefined)}>‹ Escolher outra rotina</button></>:<><h2>Qual serviço deseja consultar?</h2><p>Escolha uma rotina proposta ou registre um serviço. Não são ordens autorizadas.</p><div className="guideChoices">{checks.map(x=><button key={x.id} onClick={()=>R(x)}>{x.tarefa}</button>)}<button className="secondary" onClick={()=>B(true)}>Outro serviço / registrar relato</button></div></>}</section>
}
function LearnFlow({c,family}:{c:Catalog;family:string}){
 const [topic,T]=useState("");
 const rows=topic==="vsop"?c.documents.filter(x=>x.group===family&&!isHistorical(x)).map(x=>({id:x.id,title:(x.code||x.id)+" · "+format(x.title),url:path("document",x.id)})):topic==="study"?c.training.filter(x=>x.equipamento===family).map(x=>({id:x.id,title:x.titulo,url:path("training",x.id)})):topic==="parts"?c.components.filter(x=>x.asset_familia===family).map(x=>({id:x.id,title:x.componente,url:path("component",x.id)})):[];
 return <section className="guidePanel"><h2>O que deseja conhecer?</h2>{!topic?<div className="guideChoices"><button onClick={()=>T("vsop")}>Consultar VSOP</button><button onClick={()=>T("study")}>Estudar uma trilha</button><button onClick={()=>T("parts")}>Identificar componente</button><a href={path("gallery",family)}>Ver imagens e diagramas</a><a href={path("equipment",family)}>Ficha da máquina</a></div>:<><div className="guideChoices">{rows.map(x=><a key={x.id} href={x.url}>{x.title}</a>)}</div>{!rows.length&&<p>Conteúdo pendente para esta família.</p>}<button className="guideBack" onClick={()=>T("")}>‹ Escolher outro conteúdo</button></>}</section>
}

function HandoverFlow({c,family,team}:{c:Catalog;family:string;team:Team}){
 const [step,S]=useState(0),[status,T]=useState(""),[desc,D]=useState(""),[asset,A]=useState(""),[author,U]=useState(""),[period,P]=useState("Turno desta sessão — horário não informado"),[busy,B]=useState(false),[done,Done]=useState(false),[error,E]=useState("");
 if(privateMode())return <section className="guidePanel"><h2>Passagem de turno compartilhada</h2><p>Entre com a conta autorizada para consultar e registrar a comunicação no ambiente privado.</p><div className="guideChoices"><a href={path("mentor",family,"shared")}>Abrir comunicação por ativo</a><a href={path("rounds",family)}>Consultar diário</a></div></section>;
 if(done)return <section className="guidePanel"><h2>Comunicação salva neste aparelho</h2><p>Rascunho pendente, sem envio ou confirmação de recebimento. Use o canal oficial para comunicar o próximo turno.</p><a className="primary" href={path("mentor",family,"journey")}>Consultar rascunhos</a><a className="secondary" href={path("home")}>Início</a></section>;
 async function save(){
  if(busy)return;B(true);
  try{const draft:MentorDraft={schema:"vcp3.mentor-draft.v1",id:crypto.randomUUID(),createdAt:new Date().toISOString(),kind:"handover",family,asset:asset.trim().toUpperCase(),author:author.trim(),team,state:"PENDENTE",source:null,relatedPlaybook:null,relatedFailure:null,fields:{period:period.trim(),pending:status+(desc.trim()?" · "+desc.trim():""),completed:"",next:"",evidence:""}};
   if(!validDraft(draft,c))throw Error();await addDraft(draft);Done(true);
  }catch{E("Não foi possível salvar o rascunho. Use o canal oficial.")}finally{B(false)}
 }
 return <section className="guidePanel"><header className="guideProgress"><span>Passagem · etapa {step+1} de 4</span><progress max={4} value={step+1}/></header>
 {step===0?<><h2>O que precisa comunicar?</h2><p>Consulte o diário se ainda não conferiu as informações.</p><a href={path("rounds",family)}>Consultar histórico do ativo</a><div className="guideChoices">{["Pendência a comunicar","Sem pendência relatada","Informação incompleta / não sei"].map(x=><button key={x} onClick={()=>{T(x);S(1)}}>{x}</button>)}</div></>:step===1?<><h2>Descreva a comunicação</h2><label>Descrição {status==="Sem pendência relatada"?"(opcional)":"(obrigatória)"}<textarea maxLength={3800} value={desc} onChange={e=>D(e.target.value)}/></label><button className="primary" disabled={status!=="Sem pendência relatada"&&!desc.trim()} onClick={()=>S(2)}>Continuar</button></>:step===2?<><h2>Confirme ativo e autoria</h2><label>Tag da unidade<input maxLength={80} value={asset} onChange={e=>A(e.target.value)}/></label><label>Responsável<input maxLength={90} value={author} onChange={e=>U(e.target.value)}/></label><label>Período informado<input maxLength={160} value={period} onChange={e=>P(e.target.value)}/></label><button className="primary" disabled={!asset.trim()||!author.trim()||!period.trim()} onClick={()=>S(3)}>Revisar comunicação</button></>:<><h2>Confirmar rascunho</h2><p>{team} · {asset} · {author} · {period}</p><p>{status} · {desc}</p><small>Somente neste aparelho. Não confirma entrega ao próximo turno nem conclusão de pendências.</small><button className="primary" disabled={busy} onClick={save}>{busy?"Salvando…":"Salvar rascunho"}</button></>}
 {step>0&&<button className="guideBack" disabled={busy} onClick={()=>S(step-1)}>‹ Voltar uma etapa</button>}<p role="status">{error}</p></section>
}
