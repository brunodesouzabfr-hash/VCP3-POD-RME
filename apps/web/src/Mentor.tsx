import {MentorWorkspace} from "./MentorWorkspace";
import {useEffect,useState,type FormEvent} from "react";
import {BookOpen,Brain,ClipboardList,Compass,GraduationCap,ShieldAlert,ChartNoAxesCombined,Cloud} from "lucide-react";
import {type Catalog,type Failure,display,path,get} from "./model";
import {Head,MachineThumb,Empty} from "./common";
import {EvidenceCard,FailureSources} from "./TechnicalCenter";
import {playbooks,playbookId,sources,documentarySource,candidates,triage,lessons,baselineFields,handoverFields,validDraft,privateMode,type MentorDraft,type MentorKind,type RiskAnswer} from "./mentor";
import {addDraft,listDrafts,readDiary,exportDraft} from "./mentorStore";
import type {Team,Entry} from "./Shift";
import "./mentor.css";

const modes=[["journey","Jornada",ClipboardList],["playbooks","Playbooks",BookOpen],["triage","Triagem",Compass],["lesson","Lições",GraduationCap],["baseline","Referência",ChartNoAxesCombined],["analytics","Análise",ChartNoAxesCombined],["shared","Equipe",Cloud]] as const;
const pending="Pendente de validação local — não é procedimento autorizado.";
function Family({c,family,change,all=false}:{c:Catalog;family:string;change:(f:string)=>void;all?:boolean}){
 return <label>Equipamento<select value={family} onChange={e=>change(e.target.value)}><option value="">{all?"Todas as famílias":"Selecione a família"}</option>{c.equipment.map(x=><option value={x.id} key={x.id}>{display(x.id)}</option>)}{all&&<option value="GERAL">Geral / administrativo</option>}</select></label>
}
function Machine({family}:{family:string}){return family&&family!=="GERAL"?<a className="contextRow" href={path("equipment",family)}><MachineThumb id={family}/>{display(family)} · Ficha técnica</a>:null}
function Playbooks({c,initial,selected}:{c:Catalog;initial:string;selected:string}){
 const [f,F]=useState(initial),[q,Q]=useState(""),[id,I]=useState(selected),[level,L]=useState("Rápido"),[step,S]=useState(0);
 const rows=playbooks(c,f,q),item=playbooks(c,f).find(x=>x.id===id);
 const refs=item?sources(c,item.asset_familia,item):[];
 const topics=["Identificar o ativo e o escopo","Conferir a fonte e sua aplicabilidade","Registrar evidências e encaminhamento"];
 return <section className="sheet pad mentorPanel"><h2>Playbooks RME</h2>
  <p>Receitas de consulta e curadoria derivadas das rotinas existentes. Nenhuma delas é liberada para execução.</p>
  <Family c={c} family={f} change={v=>{F(v);I("");S(0)}} all/><Machine family={f}/>
  <label>Pesquisar rotina<input value={q} onChange={e=>{Q(e.target.value);I("");S(0)}} placeholder="Tarefa, ID, frequência ou VSOP"/></label>
  <p role="status">{rows.length} de {(c.checks??[]).length} propostas · revisão pendente</p>
  <label>Playbook<select value={item?.id||""} onChange={e=>{I(e.target.value);S(0)}}><option value="">Selecione uma proposta</option>{rows.map(x=><option key={x.id} value={x.id}>{x.id} · {display(x.asset_familia)} · {x.tarefa}</option>)}</select></label>
  {!rows.length&&<Empty>Nenhuma proposta encontrada neste filtro.</Empty>}
  {item&&<article className="mentorDetail">
   <span className="technicalState">{playbookId(item)} · {pending}</span>
   <h3>{item.tarefa}</h3>{!f&&<Machine family={item.asset_familia}/>}<p>{display(item.asset_familia)} · frequência de origem: {item.periodicidade.replaceAll("_"," ")} · {item.frequencia_origem}</p>
   <div className="mentorModes" aria-label="Nível de leitura">{["Rápido","Guiado","Estudo"].map(v=><button key={v} aria-pressed={level===v} onClick={()=>{L(v);S(0)}}>{v}</button>)}</div>
   {level==="Rápido"?<p>Objetivo da proposta: {item.criterio_de_registro}. Consulte a fonte e confirme tag, revisão, competência e autorização separadamente.</p>:level==="Guiado"?<>
    <progress value={step+1} max={topics.length} aria-label="Progresso da consulta"/><p>Etapa de consulta {step+1} de {topics.length}</p><h4>{topics[step]}</h4>
    <p>{["Por quê: a família não comprova variante nem unidade física. Identifique a tag pelos registros autorizados.","Por quê: a vigência, critérios e restrições só podem ser confirmados no documento aplicável e com o responsável local.","Por quê: uma observação ou correção relatada não comprova condição segura, causa ou retorno autorizado. Registre a lacuna."][step]}</p>
    <div className="mentorModes"><button disabled={step===0} onClick={()=>S(s=>s-1)}>Anterior</button><button disabled={step===topics.length-1} onClick={()=>S(s=>s+1)}>Próxima etapa</button></div>
   </>:<dl><dt>Ponto-chave (TWI)</dt><dd>Identidade, documento, evidência e aceitação são verificações distintas.</dd><dt>Justificativa</dt><dd>Uma rotina proposta pode não ser aplicável à variante ou ao ativo real. Não converter frequência de origem em plano homologado.</dd><dt>Critério de registro proposto</dt><dd>{item.criterio_de_registro}</dd></dl>}
   <h4>Fontes vinculadas</h4>
   {refs.length?refs.map(r=><EvidenceCard key={r.doc.id+"/"+r.chunk} c={c} family={item.asset_familia} docId={r.doc.id} chunkId={r.chunk}/>):<p>Sem trecho elegível da própria família. Solicitar documento e validação.</p>}
   {c.equipment.some(e=>e.id===item.asset_familia)&&<div className="mentorLinks"><a href={path("rounds",item.asset_familia,"service:"+item.id)}>Registrar relato de serviço</a><a href={path("mentor",item.asset_familia,"lesson:"+item.id)}>Capturar lição vinculada</a></div>}
  </article>}
 </section>
}
function Triage({c,initial}:{c:Catalog;initial:string}){
 const [f,F]=useState(initial),[tag,T]=useState(""),[risk,R]=useState<RiskAnswer|"">(""),[alarm,A]=useState(""),[id,I]=useState(""),[pattern,P]=useState(""),[record,D]=useState<Failure>(),[error,E]=useState("");
 const state=triage(risk,!!f&&!!tag.trim()),rows=candidates(c,f,alarm);
 useEffect(()=>{D(undefined);E("");if(!id||state!=="consult"||!rows.some(x=>x.id===id))return;let alive=true;get<Failure>("failure/"+encodeURIComponent(id)).then(r=>{if(alive&&r.asset_familia===f&&r.id===id)D(r)}).catch(()=>{if(alive)E("Fonte de hipótese indisponível.")});return()=>{alive=false}},[id,f,alarm,state]);
 return <section className="sheet pad mentorPanel"><h2>Triagem condicional</h2><p>Uma pergunta por vez, para organizar informação já disponível. Não solicite testes ou aproximação a partes móveis.</p>
  <Family c={c} family={f} change={v=>{F(v);I("");T("");R("");A("");P("")}}/><Machine family={f}/>
  <label>Tag do ativo (identificação disponível)<input value={tag} onChange={e=>{T(e.target.value);I("")}} maxLength={80}/></label>
  <fieldset><legend>Há risco, proteção comprometida ou dúvida?</legend>{([["risk","Sim, há risco"],["unknown","Não sei"],["reported-none","Nenhum risco relatado"]] as const).map(([v,l])=><button type="button" key={v} aria-pressed={risk===v} onClick={()=>{R(v);I("")}}>{l}</button>)}</fieldset>
  {risk&&state==="escalate"?<div className="caution" role="alert"><ShieldAlert/> Não prossiga com intervenção. Registre a ocorrência e escale pelo canal oficial. Este fluxo não autoriza partida.<a href={path("rounds",f||"all","incident")}>Registrar risco ou dúvida</a></div>:risk&&state==="identify"?<p role="alert">Confirme família e tag nos registros autorizados antes de consultar hipóteses.</p>:risk&&state==="consult"&&<>
   <p className="notice">Nenhum risco relatado não equivale a condição segura. Consulta documental apenas.</p>
   <label>Como o sintoma se apresenta?<select value={pattern} onChange={e=>P(e.target.value)}><option value="">Selecione</option>{["Contínuo","Intermitente","Após mudança relatada","Não sei"].map(s=><option key={s}>{s}</option>)}</select></label>
   {pattern&&<><p>O padrão é contexto de investigação, não determina a causa. Preserve o histórico.</p><label>Código literal (opcional)<input value={alarm} onChange={e=>{A(e.target.value);I("")}} maxLength={100}/></label>
   <label>Sintoma catalogado<select value={id} onChange={e=>I(e.target.value)}><option value="">Selecione ou deixe desconhecido</option>{rows.map(r=><option value={r.id} key={r.id}>{r.sintoma}</option>)}</select></label>
   {!rows.length&&<Empty>Nenhuma hipótese literal compatível. Não atribuir código ou causa; registrar lacuna.</Empty>}
   {error&&<p role="alert">{error}</p>}
   {record&&record.id===id&&<article className="mentorDetail"><span className="technicalState">Hipótese · {record.id}</span><h3>{record.sintoma}</h3><p>{record.hipoteses}</p><p>Fonte e escopo exigem confirmação. Não executar os procedimentos com base nesta hipótese.</p><FailureSources c={c} record={record}/><a className="technicalLink" href={path("mentor",f,"lesson-failure:"+record.id)}>Registrar raciocínio e evidências</a></article>}
   <a className="technicalLink" href={path("rounds",f,"incident")}>Registrar ocorrência / causa ainda desconhecida</a></>}
  </>}
 </section>
}
function DraftForm({c,initial,team,kind,linked,linkedFailure}:{c:Catalog;initial:string;team:Team;kind:MentorKind;linked?:string;linkedFailure?:string}){
 const [f,F]=useState(initial),[consent,C]=useState(false),[rows,D]=useState<MentorDraft[]>([]),[msg,M]=useState(""),[busy,B]=useState(false),[source,S]=useState(""),[pb,P]=useState(linked?"PB-"+linked:""),[failure,H]=useState(linkedFailure||"");
 const restricted=privateMode(),fields=kind==="lesson"?lessons:kind==="baseline"?baselineFields:handoverFields;
 async function load(){try{D(await listDrafts())}catch{M("Histórico local indisponível.")}}
 async function save(e:FormEvent<HTMLFormElement>){
  e.preventDefault();if(!consent||busy||restricted)return;
  const form=e.currentTarget,data=new FormData(form),read=(k:string)=>String(data.get(k)||"").trim();
  const values=Object.fromEntries(fields.map(([k])=>[k,read(k)]));
  const file=data.get("photo");const attachment=file instanceof File&&file.size?file:undefined;
  const draft:MentorDraft={schema:"vcp3.mentor-draft.v1",id:crypto.randomUUID(),createdAt:new Date().toISOString(),kind,family:f,asset:read("asset"),author:read("author"),team,state:"PENDENTE",source:documentarySource(c,f,source),relatedPlaybook:pb||null,relatedFailure:failure||null,fields:values,attachment};
  if((source&&!draft.source)||!validDraft(draft,c)){M("Confira família, tag, autor, campos obrigatórios, fontes e anexos. Nenhum rascunho foi salvo.");return}
  B(true);try{await addDraft(draft);await load();form.reset();S("");P("");H("");M("Rascunho salvo neste navegador. Revisão pendente.");}catch{M("Não foi possível salvar. Use o canal oficial.")}finally{B(false)}
 }
 const title=kind==="lesson"?"Lições aprendidas":kind==="baseline"?"Golden Baseline · coleta de referência":"Passagem de turno · rascunho por ativo";
 return <section className="sheet pad mentorPanel"><h2>{title}</h2>
  <p>{kind==="lesson"?"Registre o raciocínio, hipóteses, evidências e aprendizado. Não é solução publicada.":kind==="baseline"?"Registre uma leitura contextualizada; não estabelece limite, comparação de segurança ou parâmetro aprovado.":"Prepare um resumo para revisão e envio pelo canal oficial. Este rascunho não confirma entrega ou recebimento."}</p>
  {restricted?<p className="notice">No piloto autenticado, importação e salvamento locais são bloqueados. <a href={path("mentor",f||"all","shared")}>Abrir curadoria compartilhada</a> para os ativos concedidos à sua conta.</p>:<>
   <label className="mentorConsent"><input type="checkbox" checked={consent} onChange={e=>{C(e.target.checked);D([]);if(e.target.checked)void load()}}/> Estou em dispositivo autorizado; os rascunhos ficam neste navegador e podem ser apagados pelo gerenciamento de dados do navegador.</label>
   {consent&&<form key={f} onSubmit={save} className="mentorPanel">
    <Family c={c} family={f} change={v=>{F(v);S("");P("");H("")}}/><small>Alterar a família reinicia o formulário para evitar vínculo indevido.</small><Machine family={f}/>
    <label>Tag do ativo<input name="asset" required maxLength={80}/></label><label>Autor declarado<input name="author" required maxLength={90}/></label>
    <label>Documento relacionado (opcional)<select value={source} onChange={e=>S(e.target.value)}><option value="">Fonte não confirmada</option>{c.documents.filter(d=>documentarySource(c,f,d.id)).map(d=><option value={d.id} key={d.id}>{d.code||d.id} · Rev. {d.revision||"pendente"} · {d.title}</option>)}</select></label>
    <label>Playbook relacionado (opcional)<select value={pb} onChange={e=>P(e.target.value)}><option value="">Sem vínculo</option>{playbooks(c,f).filter(x=>x.asset_familia===f).map(x=><option value={playbookId(x)} key={x.id}>{x.id} · {x.tarefa}</option>)}</select></label>
    <label>Hipótese relacionada (opcional)<select value={failure} onChange={e=>H(e.target.value)}><option value="">Sem hipótese confirmada</option>{candidates(c,f,"").map(x=><option value={x.id} key={x.id}>{x.sintoma}</option>)}</select></label>
    {fields.map(([k,l])=><label key={k}>{l}<textarea name={k} maxLength={4000} rows={2} required={(kind==="lesson"?["title","symptom","evidence"]:kind==="baseline"?["parameter","value","unit","context"]:["period","pending"]).includes(k)}/></label>)}
    <label>Foto autorizada (opcional)<input name="photo" type="file" accept="image/png,image/jpeg,image/webp"/></label>
    <button disabled={busy} className="primary">{busy?"Salvando…":"Salvar rascunho pendente"}</button>
   </form>}
   <p role="status">{msg}</p>
   {consent&&<><h3>Registros locais · {rows.filter(r=>r.kind===kind).length}</h3>{rows.filter(r=>r.kind===kind).sort((a,b)=>b.createdAt.localeCompare(a.createdAt)).map(d=><details className="mentorDetail" key={d.id}><summary>{display(d.family)} · {d.asset} · {d.fields.title||d.fields.parameter||d.fields.period} · Pendente</summary><p>{d.author} · {d.team} · {new Date(d.createdAt).toLocaleString("pt-BR")}</p><dl>{fields.filter(([k])=>d.fields[k]).map(([k,l])=><div key={k}><dt>{l}</dt><dd>{d.fields[k]}</dd></div>)}</dl><p>Fonte: {d.source?d.source.id+" · Rev. "+(d.source.revision||"pendente"):"não confirmada"}. Vínculos: {d.relatedPlaybook||"—"} / {d.relatedFailure||"—"}.</p>{d.attachment&&<p>Foto local: {d.attachment.name}</p>}<button onClick={()=>void exportDraft(d).catch(()=>M("Não foi possível exportar."))}>Exportar rascunho com referência / foto</button></details>)}</>}
  </>}
 </section>
}
function Journey({c,team,initial}:{c:Catalog;team:Team;initial:string}){
 const [entries,Q]=useState<Entry[]|null>(null),[error,E]=useState("");
 const data=entries?.filter(x=>x.team===team);
 return <><section className="sheet pad mentorPanel"><h2>Jornada do turno · {team}</h2><p>Atalhos para registros e consulta. Não indica estado operacional nem cumprimento de PM.</p>
 <div className="mentorJourney">{[["Preparar pendências / passagem","mentor","journey"],["Ronda diária","rounds",""],["Diagnosticar falha","mentor","triage"],["Registrar serviço","rounds","service"],["Capturar aprendizado","mentor","lesson"]].map(([title,route,anchor],i)=><a href={i===0?"#handover-draft":path(route,initial||"all",anchor||undefined)} onClick={i===0?e=>{e.preventDefault();document.getElementById("handover-draft")?.scrollIntoView()}:undefined} key={title}><span>{i+1}</span>{title}</a>)}</div>
 {!privateMode()&&<><button onClick={()=>void readDiary().then(Q).catch(()=>E("Diário local indisponível."))}>Consultar contagem histórica deste navegador</button>{error&&<p role="alert">{error}</p>}{data&&<p role="status">{data.length} registros históricos para {team} · {data.filter(x=>x.incident).length} com desvio relatado. Não são registros de um único turno nem indicadores de manutenção.</p>}</>}
 </section><div id="handover-draft"><DraftForm c={c} initial={initial} team={team} kind="handover"/></div></>
}
function Analytics({c,initial}:{c:Catalog;initial:string}){
 const [entries,D]=useState<Entry[]|null>(null),[family,F]=useState(initial),[team,T]=useState(""),[start,S]=useState(""),[end,E]=useState(""),[msg,M]=useState("");
 const invalid=!!start&&!!end&&start>end;
 const day=(t:string)=>{const d=new Date(t);if(!Number.isFinite(d.getTime()))return "";return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-")};
 const filtered=(entries??[]).filter(r=>(!family||r.machine===family)&&(!team||r.team===team)&&(!start||day(r.time)>=start)&&(!end||day(r.time)<=end));
 const errors=filtered.filter(r=>r.incident&&r.audit?.kind!=="service");
 const cats=new Map<string,number>(),groups=new Map<string,{label:string,count:number}>();
 for(const r of errors){
  const cat=r.audit?.category||"Sem categoria (ronda/registro antigo)";cats.set(cat,(cats.get(cat)||0)+1);
  if(r.code||r.audit?.kind==="error"){const label=display(r.machine)+" / "+r.asset+" / "+(r.code?"Código "+r.code:cat+" (sem código)");const key=JSON.stringify([r.machine,r.asset,r.code?"code":"category",r.code||cat]);groups.set(key,{label,count:(groups.get(key)?.count||0)+1})}
 }
 const pareto=[...cats].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));
 const repeat=[...groups.values()].filter(x=>x.count>1).sort((a,b)=>b.count-a.count);
 return <section className="sheet pad mentorPanel"><h2>Análise de relatos locais</h2><p>Contagens de registros, não falhas confirmadas. Sem MTBF, MTTR, disponibilidade ou indicadores de PM até existirem eventos e tempos validados.</p>
 {privateMode()?<p className="notice">Agregação corporativa ainda não autorizada neste piloto. Consulte o histórico autenticado.</p>:<>
 <button onClick={()=>void readDiary().then(r=>{D(r);M("Diário deste navegador consultado.")}).catch(()=>M("Diário local indisponível."))}>Carregar diário local autorizado</button><p role="status">{msg}</p>
 {entries&&<><Family c={c} family={family} change={F} all/><label>Equipe<select value={team} onChange={e=>T(e.target.value)}><option value="">BLUE + RED</option><option>BLUE</option><option>RED</option></select></label>
 <div className="mentorModes"><label>Data inicial<input type="date" value={start} onChange={e=>S(e.target.value)}/></label><label>Data final<input type="date" value={end} onChange={e=>E(e.target.value)}/></label></div><small>Datas conforme fuso do navegador: {Intl.DateTimeFormat().resolvedOptions().timeZone}. Sem datas, todos os registros locais.</small>
 {invalid?<p role="alert">O período inicial deve preceder o final.</p>:<><p>{filtered.length} relatos · {errors.length} desvios relatados · {filtered.filter(r=>r.audit?.kind==="service").length} serviços relatados.</p>
 <h3>Distribuição de desvios</h3>{pareto.length?pareto.map(([name,count])=><div className="mentorBar" key={name}><span>{name} · {count}</span><progress value={count} max={errors.length} aria-label={name}/></div>):<Empty>Nenhum desvio no filtro.</Empty>}
 <h3>Grupos com mais de um relato</h3>{repeat.length?repeat.map(r=><p key={r.label}>{r.label} · {r.count} relatos</p>):<Empty>Nenhuma repetição no filtro.</Empty>}<p>Grupos por tag, família e código ou categoria sem código não comprovam causa comum nem reincidência causal.</p></>}
 </>}</>}
 </section>
}
export function Mentor({c,team,initial="",anchor=""}:{c:Catalog;team:Team;initial?:string;anchor?:string}){
 const f=c.equipment.some(x=>x.id===initial)||initial==="GERAL"?initial:"";
 const mode=anchor.startsWith("playbooks")?"playbooks":anchor.startsWith("lesson")?"lesson":modes.some(([x])=>x===anchor)?anchor:"journey";
 return <div className="mentor"><Head title="Mentor RME" sub="Consulta, raciocínio, evidências e transmissão de conhecimento."/>
 <nav className="mentorNav" aria-label="Módulos do mentor">{modes.map(([k,title,Icon])=><a key={k} aria-current={mode===k?"page":undefined} href={path("mentor",f||"all",k)}><Icon size={20}/>{title}</a>)}</nav>
 {mode==="shared"?<MentorWorkspace c={c} team={team} initial={f}/>:mode==="playbooks"?<Playbooks c={c} initial={f} selected={anchor.split(":")[1]||""}/>:mode==="triage"?<Triage c={c} initial={f}/>:mode==="lesson"?<DraftForm c={c} initial={f} team={team} kind="lesson" linked={anchor.startsWith("lesson:")?anchor.split(":")[1]:undefined} linkedFailure={anchor.startsWith("lesson-failure:")?anchor.split(":")[1]:undefined}/>:mode==="baseline"?<DraftForm c={c} initial={f} team={team} kind="baseline"/>:mode==="analytics"?<Analytics c={c} initial={f}/>:<Journey c={c} initial={f} team={team}/>}
 </div>
}
