import {useState} from "react";
import {Access,type Journal} from "./Shared";
import {journal,photos,roundQuestions,type Entry,type Team} from "./Shift";
import {errorCategories,serviceCategories,risks,outcomes,type Audit} from "./maintenance";
import {display,path,type MaintenanceCheck} from "./model";

export type RecordMode="round"|"error"|"service";
export type RecordSeed={mode:RecordMode;family:string;team:Team;description?:string;code?:string;risk?:typeof risks[number];routine?:MaintenanceCheck;source?:string};
let recent:{asset:string;author:string;family:string;team:Team}|undefined;
export function GuidedRecord(seed:RecordSeed){
 return <Access>{(shared,panel)=><RecordFlow key={seed.family+seed.mode+seed.team} seed={seed} shared={shared} history={panel}/>}</Access>;
}
function RecordFlow({seed,shared,history}:{seed:RecordSeed;shared?:Journal;history?:(family:string)=>React.ReactNode}){
 const {family,team,mode}=seed, round=mode==="round";
 const qs=roundQuestions(family);
 const [step,S]=useState(0),[answers,A]=useState<string[]>([]),[category,C]=useState(""),[risk,R]=useState(seed.risk||""),[outcome,O]=useState<typeof outcomes[number]>(outcomes[0]);
 const [asset,Asset]=useState(""),[author,Author]=useState(shared?.login||""),[description,D]=useState(seed.description||""),[code,Code]=useState(seed.code||""),[correction,U]=useState("");
 const [files,F]=useState<File[]>([]),[after,After]=useState<File[]>([]),[busy,B]=useState(false),[message,M]=useState(""),[done,Done]=useState(false);
 const categories=mode==="service"?serviceCategories:errorCategories;
 const deviation=round?answers.some(a=>a!=="Não"):risk===risks[0];
 const recall=!shared&&recent?.family===family&&recent.team===team?recent:undefined;
 const steps=round?6:6;
 const go=(n:number)=>{M("");S(n)};
 const source=(seed.source||"Observação relatada — vigência documental não confirmada").slice(0,200);
 async function save(){
  if(busy||shared?.readonly||!asset.trim()||!author.trim()||(!round&&!description.trim())||(round&&answers.length!==qs.length)||(outcome===outcomes[1]&&!correction.trim())||(after.length&&!correction.trim()))return M("Confira os campos obrigatórios.");
  B(true);M("");
  try{
   const data=new FormData();files.forEach(f=>data.append("before",f));after.forEach(f=>data.append("after",f));
   const item:Entry={id:crypto.randomUUID(),team,time:new Date().toISOString(),machine:family,asset:asset.trim().toUpperCase(),author:author.trim(),source,
    answers:round?qs.map((question,i)=>({question,answer:answers[i]})):[],incident:mode==="error"||deviation,code:code.trim().toUpperCase(),
    description:description.trim()||(round?"Respostas de ronda relatadas pelo técnico.":""),correction:correction.trim(),before:await photos(data,"before"),after:await photos(data,"after"),version:1,review:"PENDENTE"};
   if(!round)item.audit={kind:mode,category,risk:risk as Audit["risk"],outcome,candidate:seed.routine?.id||""};
   if(shared)await shared.enqueue(item);else {await journal("readwrite",s=>s.add(item));recent={asset:item.asset,author:item.author,family,team}}
   Done(true);
  }catch(e){M(e instanceof Error&&e.message==="photos"?"Use até 3 fotos JPEG, PNG ou WebP de até 6 MB por campo.":"Não foi possível registrar. Preserve as informações e use o canal oficial.")}
  finally{B(false)}
 }
 if(shared?.readonly)return <section className="guidePanel"><h2>Somente consulta</h2><p>Esta conta não pode registrar ocorrências.</p>{history?.(family)}</section>;
 if(done)return <section className="guidePanel" role="status"><h2>{shared?"Registro aceito na fila":"Registro salvo neste aparelho"}</h2><p>Revisão pendente. {shared?"Confira o envio no histórico.":"Sem sincronização."} O registro não encerra OS nem libera equipamento.</p><a className="primary" href={path("rounds",family)}>Ver histórico</a><a className="secondary" href={path("home")}>Voltar ao início</a></section>;
 return <section className="guidePanel guideRecord">
  <header className="guideProgress"><small>{display(family)} · {team} · {round?"Ronda":mode==="error"?"Ocorrência":"Serviço"}</small><span>Etapa {step+1} de {steps}</span><progress max={steps} value={step+1}/></header>
  {deviation&&<p className="notice error" role="alert">Risco, desvio ou dúvida relatada. Não prossiga com intervenção; use o canal oficial. Registre apenas o que já conhece.</p>}
  {round&&step<3?<><h2>{qs[step]}</h2><p>Responda somente pelo que já sabe; não realize verificações em condição insegura.</p><div className="guideChoices">{["Não","Sim","Não sei"].map(a=><button key={a} onClick={()=>{A(old=>[...old.slice(0,step),a]);go(step+1)}}>{a}</button>)}</div></>:null}
  {!round&&step===0&&<><h2>Qual a categoria do relato?</h2><div className="guideChoices compact">{categories.map(x=><button key={x} onClick={()=>{C(x);go(1)}}>{x}</button>)}</div></>}
  {!round&&step===1&&<><h2>Há risco ou dúvida de segurança?</h2><div className="guideChoices">{(seed.risk===risks[0]?[risks[0]]:risks).map(x=><button key={x} onClick={()=>{R(x);go(2)}}>{x}</button>)}</div><small>“Nenhum risco relatado” não atesta segurança.</small></>}
  {!round&&step===2&&<><h2>Qual é a situação relatada?</h2><div className="guideChoices">{outcomes.map(x=><button key={x} onClick={()=>{O(x);go(3)}}>{x}</button>)}</div></>}
  {step===3&&<><h2>Identifique a unidade física</h2><p>Use a tag real e a autoria. A família e o turno já foram preenchidos.</p>
   {recall&&<button className="secondary" onClick={()=>{Asset(recall.asset);Author(recall.author);go(4)}}>Reusar {recall.asset} · {recall.author} (confirme que é o mesmo ativo e autor)</button>}
   <label>Tag da unidade<input value={asset} onChange={e=>Asset(e.target.value)} maxLength={80}/></label>
   <label>Responsável<input value={author} readOnly={!!shared} onChange={e=>Author(e.target.value)} maxLength={90}/></label>
   <button className="primary" disabled={!asset.trim()||!author.trim()} onClick={()=>go(4)}>Continuar</button></>}
  {step===4&&<><h2>{round?"Adicionar observações?":"Relate o que aconteceu"}</h2><p>Foto opcional. Não se aproxime de partes móveis nem registre em situação insegura.</p>
   <label>Descrição {round?"(opcional)":"do relato"}<textarea maxLength={8000} value={description} onChange={e=>D(e.target.value)}/></label>
   {!round&&<label>Código exibido (opcional)<input maxLength={100} value={code} onChange={e=>Code(e.target.value)}/></label>}
   <label>Fotos da condição (opcional)<input type="file" multiple accept="image/png,image/jpeg,image/webp" onChange={e=>F(Array.from(e.target.files||[]))}/></label>
   {!round&&outcome===outcomes[1]&&<><label>Correção relatada e resultado<textarea value={correction} onChange={e=>U(e.target.value)} maxLength={8000}/></label><label>Fotos da correção (opcional)<input type="file" multiple accept="image/png,image/jpeg,image/webp" onChange={e=>After(Array.from(e.target.files||[]))}/></label></>}
   <button className="primary" disabled={(!round&&!description.trim())||(outcome===outcomes[1]&&!correction.trim())} onClick={()=>go(5)}>{round?"Revisar respostas":"Revisar relato"}</button></>}
  {step===5&&<><h2>Confirme o registro</h2><p>{display(family)} · {asset} · {author} · {team}</p>
   {round?<ul>{qs.map((q,i)=><li key={q}>{q} <strong>{answers[i]}</strong></li>)}</ul>:<p>{category} · {risk} · {outcome}</p>}
   <p>{description||"Sem observação adicional."}</p>{correction&&<p>Correção relatada: {correction}</p>}<small>{source} · {files.length+after.length} foto(s) · revisão pendente</small>
   <p>{shared?"Compartilha com usuários autorizados; o envio depende da sincronização.":"Armazena neste perfil do navegador; não sincronizado. Use somente dados autorizados."}</p>
   <button className="primary" disabled={busy} onClick={save}>{busy?"Salvando…":shared?"Registrar na fila":"Salvar neste aparelho"}</button></>}
  {step>0&&<button className="guideBack" disabled={busy} onClick={()=>go(step-1)}>‹ Voltar uma etapa</button>}
  <p role="status">{message}</p>
 </section>
}
