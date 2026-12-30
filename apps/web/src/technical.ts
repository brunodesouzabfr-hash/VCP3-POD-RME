// Documentary retrieval only. A reference is not local authorization.
import { type Catalog, type Doc, type Failure, type SourceRef, norm,isHistorical } from "./model";

export type Confidence = "Confirmada na fonte" | "Validada localmente" | "Hipótese" | "Pendente" | "Obsoleta ou revogada";

// "Arquivado" is an editorial status, not proof of formal revocation.
export function documentStatus(doc: Doc) {
  return { source: "Confirmada na fonte" as Confidence,
    applicability: isHistorical(doc) ? "Histórico · excluído das soluções" : "Pendente de validação local",
    local: false, archived: isHistorical(doc) };
}
export const tokens = (s:string):string[] => norm(s).match(/[a-z0-9]+/g) || [];
const stop = new Set("a as o os e ou de da do das dos um uma no na em para que esta nao como com qual maquina equipamento problema falha erro codigo alarme".split(" "));
const synonyms = [
  ["jam","atolamento","atolado","obstrucao","travamento"],
  ["cola","adesivo","glue"],["faca","lamina","laminas","knife","corte"],
  ["capa","capas","cover"],["folha","folhas","papel","paper","paginas"],
  ["alimentador","alimentacao","puxar","puxando","alimentar"],
  ["vacuo","succion","succao","vacuum"],["correia","correias","belt"],
  ["pressao","pneumatica","pneumatico","psi","bar"],
  ["temperatura","termico","aquecimento","quente","superaquecimento"],
  ["sensor","sensores","fotocelula"],["rolete","roletes","rolo","rolos"],
];
const literal=(s:string)=>s.trim().toUpperCase();
export function rankFailures(rows:Failure[], family:string, query:string, alarm:string) {
  if(!family) return [];
  const words=[...new Set(tokens(query).filter(w=>!stop.has(w)))];
  const extra=new Set(synonyms.filter(s=>s.some(w=>words.includes(w))).flat());
  const code=literal(alarm);
  if(alarm.trim()&&!code)return [];
  return rows.filter(f=>f.asset_familia===family)
    .map(f=>{
      if(code) return {f,score:f.codigo_alarme_literal&&literal(f.codigo_alarme_literal)===code?100:0};
      if(!query.trim())return {f,score:1};
      const title=tokens(f.sintoma);
      const hit=words.filter(w=>title.includes(w)).length;
      const related=title.filter(w=>extra.has(w)).length;
      return {f,score:words.length?hit*10+related*2+(hit&&norm(f.sintoma).includes(norm(query))?25:0):0};
    }).filter(r=>r.score>0).sort((a,b)=>b.score-a.score||a.f.id.localeCompare(b.f.id)).map(x=>x.f);
}
export function eligibleReferences(c:Catalog, family:string, refs:SourceRef[]) {
  return (refs||[]).flatMap(ref=>{
    const doc=c.documents.find(d=>d.id===ref.document_id);
    if(!doc||isHistorical(doc)||doc.group!==family)return [];
    // A source reference may have multiple exact chunks. Do not replace a missing
    // chunk by a nearby or similarly named procedure.
    return (ref.chunks||[]).map(ch=>({doc,chunk:ch.chunk_id}));
  });
}
export function matchedEvidence(doc:Doc, chunk:string, family:string) {
  if(isHistorical(doc)||doc.group!==family)return undefined;
  return doc.chunks?.find(ch=>ch.id===chunk);
}
export const validationQuestions = [
  ["PP-Q1","Categorias de perigos e critérios de classificação"],
  ["PP-Q2","Quantidade e método de medições de folgas"],
  ["PP-Q3","Pergunta 3 · imagem/fonte ausente"],
  ["PP-Q4","Fatores a verificar na identificação de arrastamento em transportadores"],
  ["PP-Q5","Necessidade de medir o ponto ilustrado na pergunta"],
  ["PP-Q6","Instrumentos exigidos: dinamômetro, medidor de folga e régua"],
  ["PP-Q7","Registro local de rolete móvel"],
  ["PP-Q9","Periodicidade de inspeção de proteções"],
  ["PP-Q11","Registro de proteção sujeita a deterioração"],
  ["PP-ALT","Acessibilidade e altura mencionada de 2,5 m"],
] as const;
export const energyKinds=["Elétrica","Pneumática","Hidráulica","Mecânica","Térmica","Gravitacional","Produto pressurizado","Realimentação / partida externa"];
export const hazardKinds=["Arrastamento / aprisionamento","Enrosque / emaranhamento","Esmagamento / corte","Impacto","Proteção deteriorada / obstruída","Acessibilidade / região elevada"];
