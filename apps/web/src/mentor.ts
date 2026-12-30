import {type Catalog,type MaintenanceCheck,type Failure,norm,isHistorical} from "./model";
import {eligibleReferences} from "./technical";

// Source identity and local authorization are deliberately independent.
export type MentorKind = "lesson"|"baseline"|"handover";
export type MentorSource = {id:string;code:string|null;revision:string|null;date:string|null;sha256:string};
export type MentorDraft = {
 schema:"vcp3.mentor-draft.v1"; id:string; createdAt:string; kind:MentorKind;
 family:string; asset:string; author:string; team:"BLUE"|"RED"; state:"PENDENTE";
 source:MentorSource|null; relatedPlaybook:string|null; relatedFailure:string|null;
 fields:Record<string,string>; attachment?:File;
};
export const lessons = [
 ["title","Título da lição"],["symptom","O que percebeu / sintoma"],["signal","O que chamou atenção"],
 ["hypothesis","Hipótese inicial (não comprovada)"],["discarded","Hipóteses descartadas e por quê"],
 ["evidence","Evidência decisiva ou informação faltante"],["action","O que foi relatado como realizado"],
 ["verification","Como foi verificado ou o que falta verificar"],["why","Cadeia dos porquês (hipóteses e evidências, não conclusão automática)"],["different","O que faria diferente"],
 ["prevention","Proposta para evitar recorrência"],["beginner","Erro de raciocínio a evitar"]
] as const;
export const baselineFields = [["parameter","Parâmetro observado"],["value","Valor observado"],["unit","Unidade"],["context","Condição, instrumento e contexto"],["evidence","Referência da evidência"],["limits","Referência documental de critérios (sem inferir)"]] as const;
export const handoverFields = [["period","Período do turno (informado)"],["pending","Pendências / riscos a comunicar"],["completed","Atividades relatadas"],["next","Encaminhamento / responsável"],["evidence","IDs do diário/OS/evidências"]] as const;
export const playbookId=(check:MaintenanceCheck)=>"PB-"+check.id;
export function playbooks(c:Catalog,family="",q=""){
 return (c.checks??[]).filter(x=>(!family||x.asset_familia===family)&&norm([playbookId(x),x.tarefa,x.periodicidade,x.asset_familia,...eligibleReferences(c,x.asset_familia,x.referencias_locais).flatMap(r=>[r.doc.title,r.doc.code||"",r.doc.code?.replace("SOP-VCP3-","VSOP-")||""])].join(" ")).includes(norm(q.trim())));
}
export function sources(c:Catalog,family:string,check:MaintenanceCheck){
 return [...new Map(eligibleReferences(c,family,check.referencias_locais).map(r=>[r.doc.id+"/"+r.chunk,r])).values()];
}
export function documentarySource(c:Catalog,family:string,id:string):MentorSource|null{
 const d=c.documents.find(x=>x.id===id&&x.group===family&&!isHistorical(x));
 return d?{id:d.id,code:d.code,revision:d.revision,date:d.date,sha256:d.sha256}:null;
}
// Exact alarm identity: no fuzzy inference when a literal code was provided.
export function candidates(c:Catalog,family:string,alarm:string):Failure[]{
 return c.failures.filter(f=>f.asset_familia===family&&(!alarm.trim()||f.codigo_alarme_literal?.trim().toUpperCase()===alarm.trim().toUpperCase()));
}
export type RiskAnswer="risk"|"unknown"|"reported-none";
export function triage(risk:RiskAnswer|"",identity:boolean){
 if(risk!=="reported-none")return "escalate";
 if(!identity)return "identify";
 return "consult"; // No branch authorizes a machine operation.
}
export const privateMode=()=>document.querySelector('meta[name="rme-service"]')?.getAttribute("content")==="private-v1";
export function validDraft(d:MentorDraft,c:Catalog):boolean{
 if(d.state!=="PENDENTE"||!["lesson","baseline","handover"].includes(d.kind)||!d.author.trim()||!d.asset.trim()||
    !["BLUE","RED"].includes(d.team)||!c.equipment.some(e=>e.id===d.family))return false;
 if(d.source&&JSON.stringify(documentarySource(c,d.family,d.source.id))!==JSON.stringify(d.source))return false;
 if(d.relatedPlaybook&&!playbooks(c,d.family).some(x=>playbookId(x)===d.relatedPlaybook))return false;
 if(d.relatedFailure&&!c.failures.some(f=>f.id===d.relatedFailure&&f.asset_familia===d.family))return false;
 const keys=d.kind==="lesson"?lessons:d.kind==="baseline"?baselineFields:handoverFields;
 if(Object.keys(d.fields).some(k=>!keys.some(([key])=>key===k))||Object.values(d.fields).some(v=>typeof v!=="string"||v.length>4000))return false;
 const required=d.kind==="lesson"?["title","symptom","evidence"]:d.kind==="baseline"?["parameter","value","unit","context"]:["period","pending"];
 if(required.some(k=>!d.fields[k]?.trim()))return false;
 if(d.attachment&&(d.attachment.size>6000000||!["image/jpeg","image/png","image/webp"].includes(d.attachment.type)))return false;
 return true;
}
