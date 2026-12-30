import {rankFailures} from "./technical";
import { EvidenceCard, FailureSources } from "./TechnicalCenter";
import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  GitBranch,
  ShieldCheck,
} from "lucide-react";
import {
  type Catalog,
  type Component,
  type Evidence,
  type Failure,
  type Hit,
  type Training,
  display,
  format,
  get,
  localProvider,
  path,
  isHistorical,
} from "./model";
import { MachineThumb, Empty, GroupSelect, Head, Notice, Refs, Section } from "./common";
import { Loading, useRemote } from "./libraryPages";

function Citations({ rows }: { rows: Evidence[] }) {
  return (
    <div className="sheet">
      {rows.length ? (
        rows.map((r) => (
          <a
            className="row"
            key={r.chunk}
            href={path("document", r.document, r.chunk)}
          >
            <span>
              <strong>{format(r.title)}</strong>
              <small>
                {r.code || r.document} · Rev. {r.revision || "pendente"} ·{" "}
                {r.date || "Data pendente"} · {r.chunk}
                {r.lines.length ? " · L. " + r.lines.join("–") : ""}
              </small>
            </span>
            <ChevronRight size={16} />
          </a>
        ))
      ) : (
        <Empty>Sem evidência documental para esta consulta.</Empty>
      )}
    </div>
  );
}
export function Assistant({
  c,
  initial = "",
  guided = false,
}: {
  c: Catalog;
  initial?: string;
  guided?: boolean;
}) {
  const [g, G] = useState(initial),
    [q, Q] = useState(""),
    [alarm, A] = useState(""),
    [pattern, P] = useState(""),
    [condition, C] = useState(""),
    [checked, H] = useState(""),
    [photo, F] = useState<File | null>(null),
    [result, R] = useState<{
      ev: Evidence[];
      hits: Hit[];
      summary: string;
    } | null>(null),
    [busy, B] = useState(false),
    [error, E] = useState("");
  const [step,S]=useState(initial&&c.equipment.some(x=>x.id===initial)?1:0);
  const [unknown,U]=useState(false);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if(guided&&step<7){S(step+1);return}
    if(guided&&(!g||(!q.trim()&&!alarm.trim()))){E("Faltam dados. Registre a lacuna e procure a equipe responsável.");return}
    B(true);
    E("");
    R(null);
    try {
      const term = [q, alarm].filter(Boolean).join(" ");
      const hits:Hit[]=guided?rankFailures(c.failures,g,q,alarm).map(f=>({kind:"failure",id:f.id,title:f.sintoma,group:f.asset_familia,reference:"",archived:false})): [];
      // An unknown explicit alarm must not be replaced with another code or
      // loose textual matches. Use the matching failure's cited sources.
      const r=guided&&alarm.trim()?{evidence:[]}:await localProvider.retrieve(term,g);
      R({
        ev: r.evidence,
        hits: hits.slice(0, 4),
        summary: [
          display(g) || "",
          q,
          alarm,
          pattern,
          condition,
          checked,
          photo?.name,
        ]
          .filter(Boolean)
          .join(" · "),
      });
    } catch (e) {
      E((e as Error).message);
    } finally {
      B(false);
    }
  };
  return (
    <>
      <Head
        title={guided ? "Assistente de diagnóstico" : "Perguntar ao acervo"}
        sub={
          guided
            ? "Registre o que foi observado e localize fontes aplicáveis à família."
            : "Recuperação documental local, com referências para conferir cada resposta."
        }
      />
      <Notice />
      <a className="row" href={path("solutions",g)}>Consulta direta de sintomas e VSOPs <ChevronRight size={16}/></a>
      {guided&&<aside className="notice">Somente consulta. Confirme modelo, revisão, LOTO, EPI, PTW e HRO aplicáveis com a equipe autorizada. Sem evidência válida, interrompa a consulta e escale.</aside>}
      {g&&<a className="contextRow" href={path("equipment",g)}><MachineThumb id={g}/>{display(g)} · Abrir ficha</a>}
      <form className="sheet fieldform" onSubmit={submit} onChange={()=>{R(null);E("")}}>
        {guided&&<strong role="status">Etapa {step+1} de 8</strong>}
        <label hidden={guided&&step!==0}>
          Equipamento
          <GroupSelect c={c} value={g} onChange={v=>{G(v);U(false)}} />
        </label>
        <label hidden={guided&&step!==1}>
          {guided ? "Sintoma observado" : "Sua pergunta"}
          <textarea
            required={!guided}
            minLength={guided?undefined:2}
            value={q}
            onChange={(e) => Q(e.target.value)}
            placeholder="Ex.: a máquina não está puxando o papel"
          />
        </label>
        {guided && (
          <>
            <div hidden={step!==2&&step!==3}>
              <label hidden={guided&&step!==2}>
                Alarme exibido
                <input
                  value={alarm}
                  onChange={(e) => A(e.target.value)}
                  placeholder="Código ou mensagem literal"
                />
              </label>
              <label hidden={guided&&step!==3}>
                Frequência
                <select value={pattern} onChange={(e) => P(e.target.value)}>
                  <option value="">Não observada</option>
                  <option>Contínua</option>
                  <option>Intermitente</option>
                </select>
              </label>
            </div>
            <label hidden={guided&&step!==4}>
              Condição em que ocorre
              <input
                value={condition}
                onChange={(e) => C(e.target.value)}
                placeholder="Etapa, material ou momento observado"
              />
            </label>
            <label hidden={guided&&step!==5}>
              Verificações autorizadas já realizadas
              <input value={checked} onChange={(e) => H(e.target.value)} />
            </label>
            <label hidden={guided&&step!==6}>
              Evidência para o registro local
              <input
                type="file"
                accept="image/*,video/*"
                onChange={(e) => F(e.target.files?.[0] || null)}
              />
              <small>Somente o nome compõe o relato desta sessão.</small>
            </label>
          </>
        )}
        {guided&&<div className="actions">
          {step>0&&<button type="button" disabled={busy} onClick={()=>{S(step-1);R(null);E("")}}>Voltar</button>}
          {step<7&&<button type="button" onClick={()=>{
            if(step===0){G("");U(true);return}
            if(step===6)F(null);else [G,Q,A,P,C,H][step]?.("");S(step+1);
          }}>Não sei</button>}
          {unknown&&<p>Identifique o equipamento antes de prosseguir. <a href={path("equipment")}>Abrir catálogo</a></p>}
        </div>}
        {guided&&step===7&&<div><b>Revisar consulta</b><p>{[display(g),q,alarm,pattern,condition,checked,photo?.name].filter(Boolean).join(" · ")}</p></div>}
        {guided&&step<7?<button className="primary" disabled={!g}>Continuar</button>:
        <button className="primary" disabled={busy || (guided && !g)}>
          {busy ? "Consultando…" : "Consultar evidências"}{" "}
          <ArrowRight size={16} />
        </button>}
        {guided && !g && <small>Selecione uma família de equipamento.</small>}
      </form>
      <p role="status">{error}</p>
      {result && (
        <section aria-live="polite">
          <Section title="Relato da consulta" />
          <p className="sheet pad">{result.summary}</p>
          <Section title="Referências encontradas" />
          {g ? result.ev.filter(ev=>c.documents.some(d=>d.id===ev.document&&!isHistorical(d)&&d.group===g)).map(ev=><EvidenceCard key={ev.chunk} c={c} family={g} docId={ev.document} chunkId={ev.chunk}/>) : <Citations rows={result.ev} />}
          {g&&!result.ev.length&&<Empty>{alarm.trim()?"Para código literal, consulte as fontes vinculadas à hipótese abaixo. Sem correspondência, escale.":"Sem evidência para a consulta."}</Empty>}
          {guided && (
            <>
              <Section title="Hipóteses documentais para conferir" />
              {result.hits.length ? (
                <div className="sheet">
                  {result.hits.map((h) => (
                    <a className="row" key={h.id} href={path("failure", h.id)}>
                      <span>
                        <small>
                          {h.id} · {display(h.group)}
                        </small>
                        <strong>{h.title}</strong>
                      </span>
                      <ChevronRight size={16} />
                    </a>
                  ))}
                </div>
              ) : (
                <Empty>Nenhuma hipótese relacionada foi localizada.</Empty>
              )}
              <aside className="notice">
                <ShieldCheck size={20} />
                Causa pendente. Se houver risco, divergência de modelo ou falta
                de procedimento vigente, interrompa a avaliação e acione o
                responsável local. Intervenções exigem autorização específica.
              </aside>
            </>
          )}
        </section>
      )}
    </>
  );
}
export function TrainingList({
  c,
  initial = "",
}: {
  c: Catalog;
  initial?: string;
}) {
  const [g, G] = useState(initial);
  return (
    <>
      <Head
        title="Centro de treinamento"
        sub="Trilhas de estudo com referências e situações documentadas."
      />
      <GroupSelect c={c} value={g} onChange={G} />
      <Section title="Trilhas de aprendizagem" />
      <div className="lessonGrid">
        {c.training
          .filter((t) => !g || g === t.equipamento)
          .map((t) => (
            <a className="lesson" key={t.id} href={path("training", t.id)}>
              <MachineThumb id={t.equipamento}/><BookOpen size={23} />
              <small>
                {display(t.equipamento)} · {t.id}
              </small>
              <h3>{t.titulo}</h3>
              <span>
                Estudar <ArrowRight size={14} />
              </span>
            </a>
          ))}
      </div>
      {!c.training.some((t) => !g || g === t.equipamento) && (
        <Empty>Trilha pendente para este equipamento.</Empty>
      )}
    </>
  );
}
export function Lesson({ id }: { id: string }) {
  const { data: t, error } = useRemote<Training>("training/" + id);
  const [answer, A] = useState(""),[step,S]=useState(0);
  if (!t) return <Loading error={error} />;
  const stages=[["Fundamento técnico",t.aprendizado],["Observação segura",t.observacao_segura],["Quando escalar",t.escalonamento]];
  return <div className="guide"><Head title={t.titulo} sub={display(t.equipamento)+" · "+t.id}/>
    <section className="guidePanel">
     <header className="guideProgress"><span>Estudo · etapa {step+1} de 4</span><progress max={4} value={step+1}/></header>
     <p className="notice">Estudo não habilita nem autoriza intervenção. Atividade técnica exige perfil de técnico RME habilitado para a tarefa, autorização local, procedimento vigente e requisitos de segurança aplicáveis.</p>
     {step<3?<><h2>{stages[step][0]}</h2><p>{stages[step][1]}</p><button className="primary" onClick={()=>S(step+1)}>Continuar</button></>:<>
       <h2>Verifique seu aprendizado</h2><p>O que determina se a atividade estudada pode ser realizada no equipamento?</p>
       <div className="guideChoices">{["A conclusão da trilha","O procedimento vigente, o modelo aplicável e a autorização local"].map(a=><button onClick={()=>A(a)} key={a}>{a}</button>)}</div>
       {answer&&<p role="status">{answer.startsWith("O procedimento")?"Correto. O estudo serve para preparar a consulta; não concede autorização.":"Revise os critérios de segurança. A trilha não concede autorização."}</p>}
       <details><summary>Documentos e fontes de referência</summary><Refs refs={t.documentos_locais}/><div className="refs">{t.fontes.map(s=><a href={path("source",s)} key={s}>{s}<ChevronRight size={14}/></a>)}</div></details>
      </>}
     {step>0&&<button className="guideBack" onClick={()=>{S(step-1);A("")}}>‹ Voltar uma etapa</button>}
    </section><a className="secondary" href={path("guide",t.equipamento,"learn")}>Outros conteúdos</a></div>;
}
export function FailurePage({ c,id }: { c:Catalog;id: string }) {
  const { data: r, error } = useRemote<Failure>("failure/" + id);
  if (!r) return <Loading error={error} />;
  return (
    <>
      <div className="eyebrow">HIPÓTESE DOCUMENTAL / {r.id}</div>
      <Head
        title={r.sintoma}
        sub={display(r.asset_familia) + " · 02_FALHAS_POD.jsonl"}
      />
      <Notice />
      <div className="sheet pad prose">
        <h2>Hipóteses a verificar</h2>
        <p>{r.hipoteses}</p>
        <h2>Evidência indicada na fonte</h2>
        <p>{r.evidencia_segura}</p>
        <h2>Escalonamento documental</h2>
        <p>{r.roteamento}</p>
        <p>Causa e frequência no site pendentes de validação.</p>
      </div>
      <FailureSources c={c} record={r}/>
      <div className="actions"><a href={path("solutions",r.asset_familia)}>Buscar outro sintoma</a><a href={path("rounds",r.asset_familia,"incident")}>Registrar ocorrência</a></div>
    </>
  );
}
export function ComponentPage({ id }: { id: string }) {
  const { data: r, error } = useRemote<Component>("component/" + id);
  if (!r) return <Loading error={error} />;
  return (
    <>
      <Head
        title={format(r.componente)}
        sub={
          display(r.asset_familia) +
          " · " +
          id +
          " · 06_COMPONENTES_PECAS.jsonl"
        }
      />
      <div className="sheet pad">
        <h2>Identificação</h2>
        <p>Part number · {r.part_number || "Pendente de confirmação"}</p>
        <p>{r.coleta_pendente}</p>
      </div>
      <Section title="Fontes relacionadas" />
      <Refs refs={r.referencias_locais} />
    </>
  );
}
export function SourcePage({ id }: { id: string }) {
  const { data: r, error } = useRemote<{
    titulo: string;
    aplicabilidade: string;
    licenca: string;
    url: string;
  }>("source/" + id);
  if (!r) return <Loading error={error} />;
  return (
    <>
      <Head title={r.titulo} sub={"01_FONTES_EXTERNAS.jsonl · " + id} />
      <div className="sheet pad">
        <p>{r.aplicabilidade}</p>
        <p>{r.licenca}</p>
        {r.url.startsWith("https://") && (
          <a className="textlink" href={r.url} rel="noreferrer" target="_blank">
            Abrir referência externa ↗
          </a>
        )}
      </div>
    </>
  );
}
export function AlarmPage({
  c,
  initial = "",
}: {
  c: Catalog;
  initial?: string;
}) {
  const [g, G] = useState(initial),
    [q, Q] = useState("");
  const { data, error } = useRemote<Failure[]>(
    "alarms?" + new URLSearchParams({ group: g, q }),
  );
  return (
    <>
      <Head
        title="Alarmes documentados"
        sub="Busque o código literal e confira o contexto do equipamento."
      />
      <div className="filters">
        <GroupSelect value={g} onChange={G} c={c} />
        <input
          placeholder="Código literal"
          aria-label="Código literal"
          value={q}
          onChange={(e) => Q(e.target.value)}
        />
      </div>
      {!data ? (
        <Loading error={error} />
      ) : data.length ? (
        <div className="sheet">
          {data.map((r) => (
            <a className="row" key={r.id} href={path("failure", r.id)}>
              <span>
                <small>
                  {r.codigo_alarme_literal} · {display(r.asset_familia)}
                </small>
                <strong>{r.sintoma}</strong>
              </span>
              <ChevronRight size={16} />
            </a>
          ))}
        </div>
      ) : (
        <Empty>Nenhum código literal documentado para esta seleção.</Empty>
      )}
    </>
  );
}
export function MapPage({ c }: { c: Catalog }) {
  return (
    <>
      <Head
        title="Mapa da operação POD"
        sub="Explore as funções registradas no inventário. A sequência e as conexões físicas da instalação aguardam validação."
      />
      <div className="route">
        {[
          ["Impressão e preparação", ["CANON", "KOMFI"]],
          ["Encadernação e acabamento", ["VAREO", "INFINITRIM", "TITAN"]],
          ["Embalagem", ["SMIPACK"]],
          [
            "Movimentação e triagem",
            ["NBD", "DESTACKER", "STACKER", "GEBHARDT", "AGUIA"],
          ],
          [
            "Sistemas de apoio",
            ["ROBATECH", "ESTA", "BUILDING", "HUNKELER", "MOTOR", "MM_PAINEL"],
          ],
        ].map(([title, ids]) => (
          <section key={String(title)}>
            <GitBranch size={20} />
            <div>
              <h2>{title}</h2>
              <div className="maplinks">
                {(ids as string[])
                  .filter((id) => c.equipment.some((x) => x.id === id))
                  .map((id) => (
                    <a key={id} href={path("equipment", id)}>
                      <MachineThumb id={id}/>{display(id)}
                      <ChevronRight size={13} />
                    </a>
                  ))}
              </div>
            </div>
          </section>
        ))}
      </div>
      <p className="count">Fonte · 01_ATIVOS.jsonl, inventário preliminar.</p>
    </>
  );
}
