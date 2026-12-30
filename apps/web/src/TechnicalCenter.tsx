import {useEffect,useState} from "react";
import {BookOpen,ChevronRight,ShieldAlert,Search} from "lucide-react";
import {type Catalog,type Doc,type Failure,type Evidence,format,display,get,path,sectionNames,localProvider,isHistorical} from "./model";
import {Empty,GroupSelect,Head,MachineThumb,Notice,Section} from "./common";
import {eligibleReferences,matchedEvidence,rankFailures,documentStatus} from "./technical";
import "./technical.css";

export function EvidenceCard({c,family,docId,chunkId}:{c:Catalog;family:string;docId:string;chunkId:string}) {
 const meta=c.documents.find(d=>d.id===docId);
 const [opened,O]=useState(false),[doc,D]=useState<Doc>(),[error,E]=useState("");
 useEffect(()=>{
   if(!opened||!meta||isHistorical(meta)||meta.group!==family)return;
   let alive=true; get<Doc>("document/"+encodeURIComponent(docId)).then(d=>{if(alive)D(d)}).catch(()=>{if(alive)E("Trecho indisponível neste acervo.")});
   return()=>{alive=false};
 },[opened,docId,family,meta]);
 if(!meta||isHistorical(meta)||meta.group!==family)return null;
 const ch=doc&&doc.id===meta.id&&doc.sha256===meta.sha256&&matchedEvidence(doc,chunkId,family);
 const state=documentStatus(meta);
 return <article className="technicalSource">
   <small className="technicalState">Referência temática · {state.applicability}</small>
   <h3>{meta.code||meta.id} — {format(meta.title)}</h3>
   <p>{meta.id} · Rev. {meta.revision||"pendente"} · {meta.date||"data pendente"} · {display(meta.group)}</p>
   <details onToggle={e=>O(e.currentTarget.open)}>
     <summary>Conferir trecho original</summary>
     {error?<p role="alert">{error}</p>:!doc?<p role="status">Carregando trecho…</p>:!ch?<p role="alert">Referência incompatível ou trecho ausente. Não usar como solução.</p>:
       <><p><strong>Confirmada na fonte:</strong> transcrição documental, não procedimento autorizado. {sectionNames[ch.section]||ch.section} · linhas {ch.lines.join("–")||"não informadas"}.</p>
       <pre>{ch.text}</pre>
       <a className="row" href={path("document",docId,chunkId)}><BookOpen size={18}/> Abrir VSOP completo nesta seção <ChevronRight size={16}/></a></>}
   </details>
   <a className="technicalLink" href={path("document",docId,chunkId)}>Abrir fonte e revisão <ChevronRight size={16}/></a>
 </article>;
}

export function FailureSources({c,record}:{c:Catalog;record:Failure}) {
 const refs=eligibleReferences(c,record.asset_familia,record.referencias_locais);
 const unique=[...new Map(refs.map(r=>[r.doc.id+"/"+r.chunk,r])).values()];
 return <>
  <Section title="VSOPs relacionados ao sintoma"/>
  {unique.length?unique.map(r=><EvidenceCard key={r.doc.id+"/"+r.chunk} c={c} family={record.asset_familia} docId={r.doc.id} chunkId={r.chunk}/>):<Empty>Nenhum VSOP específico da família com trecho vinculado. Solicite o manual e a revisão aplicável.</Empty>}
  {record.referencias_locais?.some(ref=>!unique.some(r=>r.doc.id===ref.document_id))&&<p className="notice">Há referências de outra família, históricas ou sem trecho verificável. Foram excluídas da apresentação de soluções; confirme a equivalência documental com a engenharia.</p>}
 </>;
}

export function SolutionCenter({c,initial=""}:{c:Catalog;initial?:string}) {
 const [family,G]=useState(initial),[term,Q]=useState(""),[alarm,A]=useState("");
 const [res,R]=useState<{failures:Failure[];evidence:Evidence[]}|null>(null),[busy,B]=useState(false),[error,E]=useState("");
 const rows=rankFailures(c.failures,family,term,alarm);
 const suggestions=rankFailures(c.failures,family,"","").slice(0,6);
 const reset=()=>{R(null);E("")};
 async function search(e:React.FormEvent) {
  e.preventDefault(); if(!family||busy)return;
  B(true);reset();
  try {
   const [failures,ev]=await Promise.all([
    Promise.all(rows.slice(0,8).map(row=>get<Failure>("failure/"+encodeURIComponent(row.id)))),
    term.trim()&&!alarm.trim()?localProvider.retrieve(term,family):Promise.resolve({evidence:[]}),
   ]);
   R({failures,evidence:ev.evidence.filter(x=>c.documents.some(d=>d.id===x.document&&!isHistorical(d)&&d.group===family))});
  } catch {E("Não foi possível consultar o acervo. Nenhuma causa ou procedimento foi determinado.")}
  finally{B(false)}
 }
 return <>
  <Head title="Soluções e VSOPs" sub="Encontre o documento para o sintoma observado, sem transformar uma hipótese em causa comprovada."/>
  <Notice/>
  <form className="sheet fieldform technicalForm" onSubmit={search}>
   <fieldset disabled={busy}><label>Família do equipamento <GroupSelect c={c} value={family} onChange={v=>{G(v);reset()}}/></label></fieldset>
   {family&&<a className="contextRow" href={path("equipment",family)}><MachineThumb id={family}/>{display(family)} · ver ficha</a>}
   <label>Sintoma ou VSOP<input value={term} disabled={busy} onChange={e=>{Q(e.target.value);reset()}} placeholder="Ex.: folhas soltas, capa deslocada, VSOP-024"/></label>
   <label>Código literal da IHM (opcional)<input value={alarm} disabled={busy} onChange={e=>{A(e.target.value);reset()}} placeholder="Digite o código exatamente como aparece"/></label>
   <small>Se informar código, são aceitas apenas correspondências literais cadastradas nesta família.</small>
   <button className="primary" disabled={busy||!family}><Search size={18}/>{busy?"Consultando…":"Buscar soluções e fontes"}</button>
   {family&&!term&&!alarm&&!res&&suggestions.length>0&&<div className="technicalSuggestions"><strong>Sintomas no catálogo</strong>{suggestions.map(r=><button key={r.id} type="button" onClick={()=>{Q(r.sintoma);reset()}}>{r.sintoma}</button>)}</div>}
  </form>
  {error&&<p role="alert">{error}</p>}
  {res&&<section aria-live="polite">
   <Section title="Hipóteses relacionadas"/>
   {!res.failures.length&&<Empty>{alarm.trim()?"Código literal não localizado nesta família. Não inferir código, causa ou procedimento.":"Nenhuma hipótese cadastrada corresponde ao sintoma. Consulte os documentos relacionados ou registre a lacuna."}</Empty>}
   {res.failures.map(f=><article className="sheet pad technicalCase" key={f.id}>
    <small className="technicalState">Hipótese · {f.id} · causa não comprovada</small>
    <h2>{f.sintoma}</h2>
    <dl><dt>Possíveis causas a investigar</dt><dd>{f.hipoteses}</dd><dt>Evidência a registrar</dt><dd>{f.evidencia_segura}</dd><dt>Encaminhamento documentado para revisão</dt><dd>{f.roteamento}</dd></dl>
    <a className="row" href={path("failure",f.id)}>Ver ficha e VSOPs relacionados <ChevronRight size={16}/></a>
    <FailureSources c={c} record={f}/>
   </article>)}
   <Section title="Referências encontradas no texto dos documentos"/>
   {res.evidence.length?res.evidence.map(ev=><EvidenceCard key={ev.document+"/"+ev.chunk} c={c} family={family} docId={ev.document} chunkId={ev.chunk}/>):<Empty>Sem trecho indexado correspondente. Não há procedimento autorizado nesta consulta.</Empty>}
  </section>}
  <div className="actions"><a href={path("diagnosis",family)}>Diagnóstico guiado</a><a href={path("rounds",family,"incident")}>Registrar nova ocorrência</a><a href={path("technical",family)}>Segurança, ativos e pendências</a></div>
  <aside className="notice"><ShieldAlert size={20}/>Em caso de risco ou ausência de procedimento aplicável, escale pelo canal autorizado. Esta consulta não libera partida, ajuste ou intervenção.</aside>
 </>;
}
