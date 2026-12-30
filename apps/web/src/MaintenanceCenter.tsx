import {useState} from "react";
import {ClipboardCheck, Wrench, AlertTriangle, Search} from "lucide-react";
import {display,format,norm,path,type Catalog} from "./model";
import {Head,MachineThumb,Empty} from "./common";
import {eligibleReferences} from "./technical";
import {serviceCategories} from "./maintenance";
import "./maintenance.css";

export function MaintenanceCenter({c,initial=""}:{c:Catalog;initial?:string}){
 const [family,F]=useState(initial),[kind,K]=useState(""),[query,Q]=useState("");
 const checks=c.checks??[];
 const rows=checks.filter(x=>(!family||x.asset_familia===family)&&(!kind||(kind==="PM"?x.tipo==="PM":x.tipo!=="PM"))&&
  norm([x.id,x.tarefa,x.periodicidade,x.asset_familia,...(x.referencias_locais??[]).flatMap(r=>{const d=c.documents.find(d=>d.id===r.document_id);return [r.titulo,d?.code||"",d?.code?.replace("SOP-","VSOP-")||"",d?.code?.replace("SOP-VCP3-","VSOP-")||""]})].join(" ")).includes(norm(query.trim())));
 const context=c.equipment.some(x=>x.id===family)?family:undefined;
 return <>
  <Head title="Manutenção" sub="Serviços, propostas de rotina e erros simples por equipamento."/>
  <div className="maintenanceActions">
   <a className="sheet pad" href={path("rounds",context??"all","service")}><Wrench/><strong>Registrar serviço</strong><span>Preventiva, corretiva, inspeção, limpeza e outros.</span></a>
   <a className="sheet pad" href={path("rounds",context??"all","incident")}><AlertTriangle/><strong>Auditar erro simples</strong><span>Relato rápido, código, evidências e recorrência.</span></a>
  </div>
  <section className="sheet pad maintenancePanel">
   <h2><ClipboardCheck/> Catálogo de serviços e rotinas</h2>
   <p>{serviceCategories.join(" · ")}.</p>
   <p className="notice">Propostas de manutenção, não ordens autorizadas. Periodicidade, critérios e aplicabilidade dependem do documento vigente e da aprovação local. Nenhuma rotina libera partida ou intervenção.</p>
   <label>Equipamento<select value={family} onChange={e=>F(e.target.value)}><option value="">Todos os equipamentos</option>{c.equipment.map(e=><option value={e.id} key={e.id}>{display(e.id)}</option>)}<option value="GERAL">Geral / administrativo</option></select></label>
   {context&&<a className="contextRow" href={path("equipment",context)}><MachineThumb id={context}/>{display(context)} · ficha técnica</a>}
   <label>Tipo de rotina<select value={kind} onChange={e=>K(e.target.value)}><option value="">Todos</option><option value="PM">Preventiva (PM)</option><option value="other">Ronda / revisão</option></select></label>
   <label><Search size={17}/> Buscar rotina ou VSOP<input value={query} onChange={e=>Q(e.target.value)} placeholder="Ex.: lubrificação, filtros, VSOP-024"/></label>
   <p role="status">{rows.length} de {checks.length} rotinas catalogadas · {checks.filter(x=>x.tipo==="PM").length} PM</p>
   {!rows.length&&<Empty>{checks.length?"Nenhuma rotina neste filtro. Registre uma solicitação de serviço e a lacuna documental.":"Não há catálogo de rotinas neste pacote. Atualize a base autorizada; não há plano aprovado disponível."}</Empty>}
   <div className="maintenanceList">{rows.map(item=>{
    const refs=eligibleReferences(c,item.asset_familia,item.referencias_locais);
    return <article key={item.id} className="maintenanceItem">
     <div className="maintenanceMeta"><span>{item.id} · {display(item.asset_familia)}</span><strong>Validação pendente</strong></div>
     <h3>{item.tarefa}</h3>
     <a className="technicalLink" href={path("mentor",item.asset_familia,"playbooks:"+item.id)}>Abrir playbook de consulta</a>
     <p>{item.tipo==="PM"?"Preventiva proposta":"Ronda / revisão proposta"} · frequência de origem: {item.periodicidade.replaceAll("_"," ")}.</p>
     <details><summary>Referências e escopo documental</summary>
      <p>{format(item.frequencia_origem)}. Critério proposto: {item.criterio_de_registro}.</p>
      {refs.length?refs.map((r,i)=><a key={i} className="technicalLink" href={path("document",r.doc.id,r.chunk)}>{r.doc.code||r.doc.id} · {r.doc.title} · Rev. {r.doc.revision||"pendente"} · {r.doc.date||"data pendente"}</a>):<p>Sem trecho aplicável vinculado. Solicitar documento e validação.</p>}
     </details>
     {item.asset_familia!=="GERAL"&&c.equipment.some(e=>e.id===item.asset_familia)&&<a className="technicalLink" href={path("rounds",item.asset_familia,"service:"+item.id)}>Registrar relato vinculado à rotina</a>}
    </article>
   })}</div>
  </section>
 </>;
}
