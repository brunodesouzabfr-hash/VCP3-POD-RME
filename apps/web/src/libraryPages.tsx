import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Bookmark,
  Check,
  ChevronRight,
  Download,
  FileText,
  Fullscreen,
  Image as Picture,
  MapPin,
  ZoomIn,
} from "lucide-react";
import {
  type Catalog,
  type Doc,
  type Hit,
  type Media,
  display,
  format,
  get,
  norm,
  path,
  sample,
  resource,
  sectionNames,
  isHistorical,
  thumb,
  types,
} from "./model";
import {
  DocRow,
  Empty,
  Find,
  GroupSelect,
  Head,
  MachineCard, MachineThumb,
  MediaCard,
  More,
  Notice,
  Section,
} from "./common";
import { saveDoc } from "./offline";

export function useRemote<T>(url: string) {
  const [data, set] = useState<T>();
  const [error, fail] = useState("");
  useEffect(() => {
    let live = true;
    set(undefined);
    fail("");
    get<T>(url)
      .then((v) => {
        if (live) set(v);
      })
      .catch((e) => {
        if (live) fail(e.message);
      });
    return () => {
      live = false;
    };
  }, [url]);
  return { data, error };
}
export function Loading({ error }: { error?: string }) {
  return (
    <p role="status" className="empty">
      {error || "Carregando o acervo…"}
    </p>
  );
}

export function Procedures({
  c,
  initial = "",
}: {
  c: Catalog;
  initial?: string;
}) {
  const [group, G] = useState(initial),
    [q, Q] = useState(""),
    [archive, A] = useState(false),
    [n, N] = useState(24);
  const ds = c.documents.filter(
    (d) =>
      (archive || !d.archived) &&
      (!group || d.group === group) &&
      norm([d.title, d.code, d.path, d.revision, d.date].join(" ")).includes(
        norm(q),
      ),
  );
  return (
    <>
      <Head
        title="Procedimentos"
        sub="Consulte o texto, as imagens e a revisão de cada VSOP."
      />
      <div className="filters">
        <input
          aria-label="Título ou código VSOP"
          placeholder="Título ou código VSOP"
          value={q}
          onChange={(e) => Q(e.target.value)}
        />
        <GroupSelect c={c} value={group} onChange={G} />
        <label>
          <input
            type="checkbox"
            checked={archive}
            onChange={(e) => A(e.target.checked)}
          />{" "}
          Incluir arquivados
        </label>
      </div>
      <p className="count">{ds.length} documentos</p>
      <div className="sheet">
        {ds.slice(0, n).map((d) => (
          <DocRow key={d.id} d={d} />
        ))}
      </div>
      {!ds.length && (
        <Empty>Nenhum documento corresponde a esses filtros.</Empty>
      )}
      <More total={ds.length} n={n} set={N} />
    </>
  );
}
export function DocumentPage({
  c,
  id,
  anchor,
  bookmarks,
  toggle,
  visit,
}: {
  c: Catalog;
  id: string;
  anchor?: string;
  bookmarks: string[];
  toggle: (id: string) => void;
  visit: (id: string) => void;
}) {
  const { data: d, error } = useRemote<Doc>(
    "document/" + encodeURIComponent(id),
  );
  const [status, S] = useState(""),
    [all, A] = useState(false);
  useEffect(() => {
    if (d) {
      visit(d.id);
      if (anchor)
        document.getElementById(anchor)?.scrollIntoView({ block: "center" });
    }
  }, [d, anchor]);
  if (!d) return <Loading error={error} />;
  const media = c.media
    .filter((m) => m.docs.includes(id))
    .sort((a, b) => Number(b.curated) - Number(a.curated));
  return (
    <>
      <div className="eyebrow">
        {d.code || id} / {display(d.group)}
      </div>
      <Head title={format(d.title)} />
      <div className="meta">
        <span>{d.id}</span>
        <span>Revisão {d.revision || "pendente"}</span>
        <span>{d.date || "Data pendente"}</span>
        <span>{isHistorical(d) ? "Histórico · arquivado" : "Principal na pasta · vigência pendente"}</span>
      </div>
      <Notice />
      {isHistorical(d)?<aside className="notice" role="alert">Documento histórico. Excluído da consulta de soluções; não usar como procedimento vigente.</aside>:<aside className="notice">Confirmada na fonte: transcrição do documento indexado. Validação local, vigência e aplicabilidade seguem pendentes.</aside>}
      <div className="actions">
        <button onClick={() => toggle(id)}>
          <Bookmark size={16} />
          {bookmarks.includes(id) ? "Remover favorito" : "Favoritar"}
        </button>
        {d.original && (
          <a href={resource(id)} download>
            <Download size={16} />
            Baixar original
          </a>
        )}
        {c.offline && (
          <button
            onClick={async () => {
              try {
                await saveDoc(d);
                S("Cópia textual salva neste dispositivo autorizado.");
              } catch {
                S("Falha ao gravar a cópia local.");
              }
            }}
          >
            Guardar texto offline
          </button>
        )}
      </div>
      <p role="status">{status}</p>
      {!!d.alerts.length && (
        <div className="notice">{d.alerts.join(" · ")}</div>
      )}
      <div className="sheet docbody">
        <h2>Texto do documento</h2>
        {d.chunks.map((x, i) => (
          <details
            key={x.id}
            id={x.id}
            open={x.id === anchor || (!anchor && i === 0) || undefined}
          >
            <summary>
              {sectionNames[x.section] || format(x.section)}{" "}
              <small>
                {x.lines?.length ? "L. " + x.lines.join("–") : x.id}
              </small>
            </summary>
            <pre>{x.text}</pre>
            <small>
              {d.id} · {x.id}
            </small>
          </details>
        ))}
      </div>
      <Section title={"Imagens e vídeos do documento (" + media.length + ")"} />
      <div className="gallery">
        {media.slice(0, all ? undefined : 8).map((m) => (
          <MediaCard key={m.id} m={m} />
        ))}
      </div>
      {media.length > 8 && !all && (
        <button className="secondary" onClick={() => A(true)}>
          Ver todas as imagens
        </button>
      )}
      <Section title="Rastreabilidade" />
      <div className="sheet pad">
        <p>{d.path}</p>
        <p className="digest">SHA-256 · {d.sha256}</p>
        <p>Vigência pendente de confirmação.</p>
        {d.versions.map((v) => (
          <a className="textlink" key={v} href={path("document", v)}>
            Consultar outra versão · {v} <ArrowUpRight size={14} />
          </a>
        ))}
      </div>
    </>
  );
}
export function EquipmentPage({ c, id }: { c: Catalog; id?: string }) {
  const [q, Q] = useState("");
  if (!id)
    return (
      <>
        <Head
          title="Equipamentos"
          sub="Identificação, função e fontes disponíveis por família."
        />
        <input
          className="filterinput"
          placeholder="Localizar equipamento"
          aria-label="Localizar equipamento"
          value={q}
          onChange={(e) => Q(e.target.value)}
        />
        <div className="machines">
          {c.equipment
            .filter((g) => norm(g.id + g.modelo + g.funcao).includes(norm(q)))
            .map((g) => (
              <MachineCard c={c} id={g.id} key={g.id} />
            ))}
        </div>
      </>
    );
  const g = c.equipment.find((x) => x.id === id);
  if (!g) return <Empty>Equipamento não encontrado.</Empty>;
  const ds = c.documents.filter((d) => d.group === id && !isHistorical(d)),
    media = c.media.filter((m) => m.groups.includes(id) && m.curated),
    m = sample(c, id);
  return (
    <>
      <div className="eyebrow">FICHA DE EQUIPAMENTO</div>
      <Head title={display(id)} sub={format(g.funcao)} />
      <nav className="fieldNav"><a href="#function" onClick={e=>{e.preventDefault();document.getElementById("function")?.scrollIntoView()}}>Função</a><a href={path("alarms",id)}>Falhas e alarmes</a><a href={path("procedures",id)}>VSOPs</a><a href={path("field")}>Imagens de campo · validar modelo</a></nav>
      <div id="function" className="spec">
        {m ? <a href={path("media",m.id)}><img src={thumb(m)} alt={m.description}/></a> : <p>Foto de identificação pendente.</p>}
        <dl>
          {[
            ["Fabricante", g.fabricante],
            ["Modelo de referência", g.modelo],
            ["Identificação", g.identificacao],
            ["Etiqueta do ativo", g.asset_tag || "Pendente de confirmação"],
            ["Fonte", "01_ATIVOS.jsonl · " + id],
          ].map(([k, v]) => (
            <React.Fragment key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </React.Fragment>
          ))}
        </dl>
      </div>
      <Notice />
      <div className="actions">
        <a href={path("solutions", id)}>Soluções e VSOPs</a>
        <a href={path("maintenance", id)}>Manutenção</a>
        <a href={path("mentor", id,"playbooks")}>Playbooks e lições</a>
        <a href={path("rounds", id,"incident")}>Auditar erro simples</a>
        <a href={path("diagnosis", id)}>Investigar sintoma</a>
        <a href={path("technical", id)}>Segurança e pendências</a>
        <a href={path("alarms", id)}>Consultar alarmes</a>
        <a href={path("training-group", id)}>Ver trilhas</a>
      </div>
      <Section
        title={"Procedimentos (" + ds.length + ")"}
        to={path("procedures", id)}
        label="Ver biblioteca"
      />
      {ds.length ? (
        <div className="sheet">
          {ds.slice(0, 5).map((d) => (
            <DocRow d={d} key={d.id} />
          ))}
        </div>
      ) : (
        <Empty>Sem VSOP principal associado a esta família.</Empty>
      )}
      <Section title="Falhas e sintomas documentados" />
      <div className="sheet">
        {c.failures
          .filter((r) => r.asset_familia === id)
          .map((r) => (
            <a className="row" key={r.id} href={path("failure", r.id)}>
              <span>
                <small>Hipótese documental · {r.id}</small>
                <strong>{r.sintoma}</strong>
              </span>
              <ChevronRight size={16} />
            </a>
          ))}
      </div>
      {!c.failures.some((r) => r.asset_familia === id) && (
        <Empty>
          Sem modos de falha vinculados ao inventário POD para esta família.
        </Empty>
      )}
      <Section title="Componentes documentados" />
      <div className="sheet">
        {c.components
          .filter((r) => r.asset_familia === id)
          .map((r) => (
            <a className="row" href={path("component", r.id)} key={r.id}>
              {r.componente}
              <ChevronRight size={16} />
            </a>
          ))}
      </div>
      {!c.components.some((r) => r.asset_familia === id) && (
        <Empty>Associação pendente de confirmação.</Empty>
      )}
      <Section
        title="Galeria"
        to={path("gallery", id)}
        label="Explorar mídia"
      />
      <div className="gallery">
        {media.slice(0, 12).map((m) => (
          <MediaCard key={m.id} m={m} />
        ))}
      </div>
    </>
  );
}
export function Gallery({ c, initial = "" }: { c: Catalog; initial?: string }) {
  const [g, G] = useState(initial),
    [q, Q] = useState(""),
    [n, N] = useState(24),
    [only, O] = useState(false);
  const ms = c.media
    .filter(
      (m) =>
        (!g || m.groups.includes(g)) &&
        (!only || m.curated) &&
        norm([m.id, m.photo, m.description, ...m.docs].join(" ")).includes(
          norm(q),
        ),
    )
    .sort(
      (a, b) =>
        Number(!!b.photo) - Number(!!a.photo) ||
        Number(b.curated) - Number(a.curated),
    );
  return (
    <>
      <Head
        title="Biblioteca multimídia"
        sub="Fotografias e ilustrações associadas às suas fontes."
      />
      <div className="filters">
        <input
          placeholder="Descrição ou identificador"
          aria-label="Buscar mídia"
          value={q}
          onChange={(e) => Q(e.target.value)}
        />
        <GroupSelect c={c} value={g} onChange={G} />
        <label>
          <input
            type="checkbox"
            checked={only}
            onChange={(e) => O(e.target.checked)}
          />{" "}
          Com descrição curada
        </label>
      </div>
      <p className="count">{ms.length} recursos</p>
      <div className="gallery">
        {ms.slice(0, n).map((m) => (
          <MediaCard key={m.id} m={m} />
        ))}
      </div>
      <More total={ms.length} n={n} set={N} />
      {!ms.length && <Empty>Nenhuma mídia localizada.</Empty>}
    </>
  );
}
export function MediaView({ c, id }: { c: Catalog; id: string }) {
  const m = c.media.find((x) => x.id === id),
    ref = useRef<HTMLDivElement>(null),
    [zoom, Z] = useState(false),
    [compare, C] = useState(""),
    [note, N] = useState(""),
    [pin, P] = useState<{ x: number; y: number; text: string } | null>(null),
    [msg, M] = useState(""),
    player = useRef<HTMLVideoElement>(null),
    [times, V] = useState<{ time: number; note: string }[]>([]);
  if (!m) return <Empty>Mídia não localizada.</Empty>;
  const src = resource(id);
  return (
    <>
      <Head title={m.description} sub={m.groups.map(display).join(" · ")} />
      <div className="actions">
        {m.kind === "image" && (
          <button onClick={() => Z(!zoom)}>
            <ZoomIn size={16} />
            {zoom ? "Reduzir" : "Ampliar"}
          </button>
        )}
        <button
          onClick={() =>
            ref.current
              ?.requestFullscreen()
              .catch(() => M("Tela cheia indisponível neste navegador."))
          }
        >
          <Fullscreen size={16} />
          Tela cheia
        </button>
      </div>
      <div ref={ref} className={"viewer " + (zoom ? "zoom" : "")}>
        {m.kind === "video" ? (
          <video
            ref={player}
            src={src}
            poster={thumb(m)}
            controls
            preload="metadata"
          />
        ) : (
          <div
            className="pinbox"
            onClick={(e) => {
              if (note.trim()) {
                const r = e.currentTarget.getBoundingClientRect();
                P({
                  x: ((e.clientX - r.left) / r.width) * 100,
                  y: ((e.clientY - r.top) / r.height) * 100,
                  text: note.trim(),
                });
                N("");
              }
            }}
          >
            <img src={src} alt={m.description} />
            {pin && (
              <span
                className="pin"
                style={{ left: pin.x + "%", top: pin.y + "%" }}
                title={pin.text}
              >
                ●
              </span>
            )}
          </div>
        )}
      </div>
      <p role="status">{msg}</p>
      {m.kind === "video" && (
        <div className="sheet pad">
          <label>
            Anotação temporal desta sessão
            <input
              value={note}
              maxLength={180}
              onChange={(e) => N(e.target.value)}
            />
          </label>
          <button
            disabled={!note.trim()}
            onClick={() => {
              V([
                ...times,
                { time: player.current?.currentTime || 0, note: note.trim() },
              ]);
              N("");
            }}
          >
            Marcar instante atual
          </button>
          {times.map((t, i) => (
            <button
              className="quiz"
              key={i}
              onClick={() => {
                if (player.current) player.current.currentTime = t.time;
              }}
            >
              {t.time.toFixed(1)} s · {t.note}
            </button>
          ))}
        </div>
      )}
      {m.kind === "image" && (
        <div className="sheet pad">
          <label>
            Marcação de estudo nesta sessão
            <input
              value={note}
              maxLength={180}
              onChange={(e) => N(e.target.value)}
              placeholder="Escreva uma nota e toque no ponto da imagem"
            />
          </label>
          {pin && (
            <p>
              <MapPin size={16} /> {pin.text}{" "}
              <button onClick={() => P(null)}>Remover</button>
            </p>
          )}
          <label>
            Comparar com outra imagem
            <select value={compare} onChange={(e) => C(e.target.value)}>
              <option value="">Selecione uma imagem</option>
              {c.media
                .filter((x) => x.id !== id && x.kind === "image" && x.curated)
                .map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.photo || x.id.slice(0, 8)} · {x.description}
                  </option>
                ))}
            </select>
          </label>
          {compare && (
            <div className="compare">
              <img src={src} alt={m.description} />
              <img
                src={resource(compare)}
                alt={c.media.find((x) => x.id === compare)?.description}
              />
            </div>
          )}
        </div>
      )}
      <Section title="Origem e documentos relacionados" />
      <div className="sheet pad">
        <p>
          {m.source} · {m.photo || id}
        </p>
        {m.docs.map((d) => (
          <DocRow d={c.documents.find((x) => x.id === d)!} key={d} />
        ))}
      </div>
    </>
  );
}
export function SearchPage({ c, q }: { c: Catalog; q: string }) {
  const [g, G] = useState(""),
    [kind, K] = useState(""),
    [arch, A] = useState(false);
  const { data, error } = useRemote<Hit[]>(
    "search?" +
      new URLSearchParams({ q, group: g, kind, archive: arch ? "1" : "0" }),
  );
  return (
    <>
      <Head title="Pesquisa universal" />
      <Find catalog={c} initial={q} />
      <div className="filters">
        <GroupSelect c={c} value={g} onChange={G} />
        <select
          aria-label="Tipo de resultado"
          value={kind}
          onChange={(e) => K(e.target.value)}
        >
          <option value="">Todo o acervo</option>
          {Object.entries(types).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
        <label>
          <input
            type="checkbox"
            checked={arch}
            onChange={(e) => A(e.target.checked)}
          />{" "}
          Incluir arquivados
        </label>
      </div>
      {!data ? (
        <Loading error={error} />
      ) : (
        <>
          <p className="count">
            {data.length === 80 ? "Primeiros 80" : data.length} resultados para
            “{q}”
          </p>
          <div className="sheet">
            {data.map((h) => (
              <a
                className="row"
                href={path(
                  h.kind,
                  h.id,
                  h.kind === "document" ? h.reference : undefined,
                )}
                key={h.kind + h.id}
              >
                <span className="rowIcon">
                  <FileText size={19} />
                </span>
                <MachineThumb id={h.group}/><span className="grow">
                  <small>
                    {types[h.kind]} · {display(h.group)}{" "}
                    {h.archived ? "· Arquivado" : ""}
                  </small>
                  <strong>{format(h.title)}</strong>
                  <small>{h.reference}</small>
                </span>
                <ChevronRight size={16} />
              </a>
            ))}
          </div>
          {!data.length && (
            <Empty>
              Nenhuma fonte encontrada. Tente o código literal ou um termo mais
              curto. <a href={path("equipment")}>Ver equipamentos</a> · <a href={path("procedures")}>Consultar VSOPs</a>
            </Empty>
          )}
        </>
      )}
    </>
  );
}
