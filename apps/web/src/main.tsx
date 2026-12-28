import { developmentBacklog } from "./developmentBacklog";
import { snapshot } from "./snapshot";
import {BrandImage,BrandImport} from "./Brand";
import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Activity,
  BookMarked,
  Bookmark,
  BookOpen,
  Boxes,
  ChevronRight,
  Database,
  FileText,
  FolderOpen,
  House,
  Images,
  Layers3,
  Menu,
  MessageSquareText,
  Moon,
  Network,
  PanelLeftClose,
  Radio,
  ScanLine,
  Search,
  ShieldCheck,
  Sun,
  WifiOff,
  X,
} from "lucide-react";
import Home from "./home";
import { type Catalog, type Doc, format, get, path } from "./model";
import { DocRow, Empty, Head, Section } from "./common";
import {
  DocumentPage,
  EquipmentPage,
  Gallery,
  MediaView,
  Procedures,
  SearchPage,
} from "./libraryPages";
import {
  AlarmPage,
  Assistant,
  ComponentPage,
  FailurePage,
  Lesson,
  MapPage,
  SourcePage,
  TrainingList,
} from "./assistance";
import { removeDoc, saved } from "./offline";
import "./styles.css";
const sections = [
  {
    label: "ESPAÇO DE TRABALHO",
    items: [
      ["home", "Visão geral", House],
      ["search", "Pesquisa universal", Search],
      ["favorites", "Salvos e histórico", Bookmark],
      ["backlog", "Pendências do projeto", FileText],
    ],
  },
  {
    label: "ACERVO TÉCNICO",
    items: [
      ["equipment", "Equipamentos", Boxes],
      ["procedures", "Procedimentos", FileText],
      ["gallery", "Multimídia", Images],
      ["map", "Mapa operacional", Network],
    ],
  },
  {
    label: "ASSISTÊNCIA",
    items: [
      ["diagnosis", "Diagnóstico guiado", ScanLine],
      ["alarms", "Alarmes", Activity],
      ["training", "Treinamento", BookOpen],
      ["ask", "Perguntar ao acervo", MessageSquareText],
    ],
  },
] as const;
const owner: Record<string, string> = {
  document: "procedures",
  media: "gallery",
  component: "equipment",
  failure: "diagnosis",
  source: "training",
  "training-group": "training",
};
function route() {
  try {
    return location.hash
      .replace(/^#\/?/, "")
      .split("/")
      .map(decodeURIComponent);
  } catch {
    return ["home"];
  }
}
function stored(key: string): string[] {
  try {
    return JSON.parse(sessionStorage.getItem(key) || "[]");
  } catch {
    return [];
  }
}
function Offline({ onRetry }: { onRetry?: () => void }) {
  const [docs, D] = useState<Doc[]>([]),
    [id, I] = useState(""),
    [error, E] = useState("");
  const refresh = () =>
    saved()
      .then(D)
      .catch(() => E("Armazenamento local indisponível."));
  useEffect(() => {
    refresh();
  }, []);
  const d = docs.find((x) => x.id === id);
  return (
    <>
      <Head
        title="Consulta offline"
        sub="Cópias textuais guardadas neste dispositivo autorizado."
      />
      <p role="status">{error}</p>
      {onRetry && (
        <button className="secondary" onClick={onRetry}>
          Reconectar à base privada
        </button>
      )}
      {docs.length ? (
        <div className="sheet">
          {docs.map((x) => (
            <div className="row" key={x.id}>
              <button className="grow plain" onClick={() => I(x.id)}>
                {x.id} · {format(x.title)}
              </button>
              <button
                onClick={async () => {
                  await removeDoc(x.id);
                  await refresh();
                }}
              >
                Excluir cópia
              </button>
            </div>
          ))}
        </div>
      ) : (
        <Empty>Nenhuma cópia disponível neste dispositivo.</Empty>
      )}
      {d && (
        <div className="sheet docbody">
          <h2>{format(d.title)}</h2>
          <p>
            Rev. {d.revision} · {d.date} · Vigência a confirmar
          </p>
          {d.chunks.map((ch) => (
            <details key={ch.id}>
              <summary>
                {ch.section} · {ch.id}
              </summary>
              <pre>{ch.text}</pre>
            </details>
          ))}
        </div>
      )}
    </>
  );
}

// Startup overlay follows the real catalog request, with an escape hatch.
function TechIntro({ready,failed}:{ready:boolean;failed:boolean}){
  const [dismissed,D]=useState(false);
  useEffect(()=>{const timer=window.setTimeout(()=>D(true),5000);return()=>window.clearTimeout(timer)},[]);
  if(ready||failed||dismissed)return null;
  return <div className="rmeBoot" role="region" aria-label="Inicialização">
    <style>{`
      .rmeBoot{position:fixed;inset:0;z-index:9999;display:grid;place-content:center;justify-items:center;gap:12px;padding:24px;text-align:center;background-color:#101e31;background-image:linear-gradient(#146eb422 1px,transparent 1px),linear-gradient(90deg,#146eb422 1px,transparent 1px);background-size:28px 28px;color:#f2f2f2}
      .rmeBootMark{position:relative;width:160px;height:160px;display:grid;place-items:center}
      .rmeBootMark .brandImage{width:116px;height:116px;object-fit:contain;max-width:none}
      .rmeBootMark:before{content:"";position:absolute;inset:0;border:2px solid #36516d;border-top-color:#65b5ff;border-radius:50%;animation:rmeOrbit 2s linear infinite;pointer-events:none}
      .rmeBoot h1{font-size:clamp(24px,7vw,40px);letter-spacing:.08em;margin:0;color:#fff}
      .rmeBoot p{margin:0;color:#c8e0f5}.rmeBoot button{min-height:48px;padding:8px 20px;border:1px solid #8abce7;background:#172e46;color:#fff;border-radius:8px}
      .rmeBoot button:focus-visible{outline:3px solid #fff;outline-offset:3px}
      @keyframes rmeOrbit{to{transform:rotate(360deg)}}
      @media(prefers-reduced-motion:reduce){.rmeBootMark:before{animation:none}}
    `}</style>
    <div className="rmeBootMark"><BrandImage/></div>
    <h1>RME VCP3–GRU9</h1><p>CAJAMAR · SP · BRAZIL</p>
    <p role="status">Carregando catálogo técnico…</p>
    <button type="button" onClick={()=>D(true)}>Dispensar abertura</button>
  </div>;
}

function DevelopmentBacklog(){
  const [filter,F]=useState("abertos");
  const [query,Q]=useState("");
  const open=developmentBacklog.filter(x=>!["PASS","N/A"].includes(x.status));
  const visible=developmentBacklog.filter(x=>(filter==="todos"||filter==="abertos"&&!["PASS","N/A"].includes(x.status)||x.status===filter)&& (x.id+" "+x.title).toLowerCase().includes(query.toLowerCase()));
  return <><Head title="Pendências do projeto" sub="Backlog de desenvolvimento versionado — não é checklist operacional."/>
  <p className="notice">Auditoria histórica: {developmentBacklog.length} requisitos, {open.length} abertos. Status sujeitos a nova validação. Alterações somente por revisão Git.</p>
  <label>Buscar requisito <input value={query} onChange={e=>Q(e.target.value)}/></label>{" "}
  <label>Estado <select value={filter} onChange={e=>F(e.target.value)}>{["abertos","todos","NÃO VERIFICADO","PARCIAL","FAIL","BLOQUEADO","PASS","N/A"].map(x=><option key={x}>{x}</option>)}</select></label>
  <p role="status">{visible.length} resultados</p>
  <div className="sheet">{visible.map(x=><details key={x.id}><summary>{x.id} · {x.priority} · {x.status} — {x.title}</summary><p>{x.acceptance}</p></details>)}</div>
  </>;
}
function App() {
  const [[view = "home", id, anchor], setRoute] = useState(route);
  const page = view || "home";
  const [c, C] = useState<Catalog>(),
    [error, E] = useState(""),
    [menu, M] = useState(false),
    [dark, T] = useState(localStorage.getItem("rme-theme") === "dark"),
    [marks, B] = useState(() => stored("marks")),
    [history, H] = useState(() => stored("recent"));
  const main = useRef<HTMLElement>(null),
    nav = useRef<HTMLElement>(null),
    trigger = useRef<HTMLButtonElement>(null);
  const load = () => {
    E("");
    get<Catalog>("catalog")
      .then(C)
      .catch((e) => E(e.message));
  };
  useEffect(() => {
    load();
    const change = () => {
      setRoute(route());
      M(false);
      window.scrollTo(0, 0);
      main.current?.focus({ preventScroll: true });
    };
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("rme-theme", dark ? "dark" : "light");
  }, [dark]);
  useEffect(() => {
    if (!menu) return;
    const links = nav.current?.querySelectorAll<HTMLElement>("button,a");
    links?.[0].focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        M(false);
        trigger.current?.focus();
      }
      if (e.key === "Tab" && links?.length) {
        const first = links[0],
          last = links[links.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [menu]);
  const active = owner[page] || page;
  const label =
    sections.flatMap((g) => [...g.items]).find((x) => x[0] === active)?.[1] ||
    "Consulta offline";
  const toggle = (id: string) =>
    B((old) => {
      const a = old.includes(id) ? old.filter((x) => x !== id) : [id, ...old];
      sessionStorage.setItem("marks", JSON.stringify(a));
      return a;
    });
  const visit = (id: string) =>
    H((old) => {
      const a = [id, ...old.filter((x) => x !== id)].slice(0, 20);
      sessionStorage.setItem("recent", JSON.stringify(a));
      return a;
    });
  let content: React.ReactNode;
  if (page === "backlog") content = <DevelopmentBacklog/>;
  else if (!c)
    content = error ? (
      <>
        <div role="alert" className="notice error">{error}</div>
        <Offline onRetry={load} />
      </>
    ) : (
      <p role="status">Carregando a biblioteca técnica…</p>
    );
  else
    switch (page) {
      case "home":
        content = <><p className="notice"><a href={path("backlog")}>Consultar pendências de desenvolvimento</a></p><Home c={c} /></>;
        break;
      case "procedures":
        content = <Procedures c={c} initial={id} />;
        break;
      case "document":
        content = (
          <DocumentPage
            c={c}
            id={id}
            anchor={anchor}
            bookmarks={marks}
            toggle={toggle}
            visit={visit}
          />
        );
        break;
      case "equipment":
        content = <EquipmentPage c={c} id={id} />;
        break;
      case "gallery":
        content = <Gallery c={c} initial={id} />;
        break;
      case "media":
        content = <MediaView c={c} id={id} />;
        break;
      case "search":
        content = <SearchPage c={c} q={id || ""} />;
        break;
      case "ask":
      case "diagnosis":
        content = (
          <Assistant c={c} initial={id} guided={page === "diagnosis"} />
        );
        break;
      case "map":
        content = <MapPage c={c} />;
        break;
      case "training":
        content = id ? <Lesson id={id} /> : <TrainingList c={c} />;
        break;
      case "training-group":
        content = <TrainingList c={c} initial={id} />;
        break;
      case "failure":
        content = <FailurePage id={id} />;
        break;
      case "alarms":
        content = <AlarmPage c={c} initial={id} />;
        break;
      case "source":
        content = <SourcePage id={id} />;
        break;
      case "component":
        content = <ComponentPage id={id} />;
        break;
      case "offline":
        content = <Offline />;
        break;
      case "favorites":
        content = (
          <>
            <Head
              title="Salvos e histórico"
              sub="Documentos marcados e consultados nesta sessão."
            />
            <a className="secondary" href={path("offline")}>
              <WifiOff size={16} /> Consultar cópias offline
            </a>
            {[
              [marks, "Favoritos"],
              [history, "Consultados recentemente"],
            ].map(([items, title]) => (
              <section key={String(title)}>
                <Section title={String(title)} />
                {items.length ? (
                  <div className="sheet">
                    {(items as string[])
                      .map((x) => c.documents.find((d) => d.id === x))
                      .filter((d) => !!d)
                      .map((d) => (
                        <DocRow key={d.id} d={d} />
                      ))}
                  </div>
                ) : (
                  <Empty>
                    {title === "Favoritos"
                      ? "Use “Favoritar” ao abrir um procedimento."
                      : "Os procedimentos abertos aparecerão aqui."}
                  </Empty>
                )}
              </section>
            ))}
          </>
        );
        break;
      default:
        content = (
          <Empty>
            Página não encontrada.{" "}
            <a href={path("home")}>Voltar à biblioteca</a>
          </Empty>
        );
    }
  return (
    <>
      <TechIntro ready={!!c} failed={!!error}/>
      <a
        className="skip"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          main.current?.focus();
        }}
      >
        Ir ao conteúdo
      </a>
      {menu && <div className="overlay" onClick={() => M(false)} />}
      <aside
        ref={nav}
        className={"sidebar " + (menu ? "shown" : "")}
        aria-label="Navegação principal"
      >
        <a className="brand" href={path("home")}>
          <BrandImage/>
          <span>
            <b>
              VCP3 <em>POD</em>
            </b>
            <small>RME Knowledge Engine</small>
          </span>
        </a>
        <button
          className="closeMenu"
          aria-label="Fechar menu"
          onClick={() => {
            M(false);
            trigger.current?.focus();
          }}
        >
          <X />
        </button>
        <nav>
          {sections.map((s) => (
            <div className="navgroup" key={s.label}>
              <h2>{s.label}</h2>
              {s.items.map(([key, title, Icon]) => (
                <a
                  className={active === key ? "current" : ""}
                  aria-current={active === key ? "page" : undefined}
                  key={key}
                  href={path(key)}
                  onClick={() => M(false)}
                >
                  <Icon size={18} />
                  {title}
                </a>
              ))}
            </div>
          ))}
        </nav>
        <details className="brandSettings"><summary>Identidade visual</summary><BrandImport/></details><div className="site">
          <span>
            <Layers3 size={20} />
          </span>
          <div>
            <b>VCP3</b>
            <small>Print on Demand</small>
          </div>
        </div>
      </aside>
      <div className="app">
        <header className="topbar">
          <button
            ref={trigger}
            className="menuToggle iconBtn"
            aria-label="Abrir menu"
            aria-expanded={menu}
            onClick={() => M(true)}
          >
            <Menu size={21} />
          </button>
          <a href={path("home")}>Biblioteca</a>
          <ChevronRight size={14} />
          <span className="mobileBrand"><BrandImage/></span><b>{label}</b>
          <div className="right">
            <span className="local">
              <i /> Acervo local
            </span>
            <button
              className="iconBtn"
              aria-label={dark ? "Ativar modo claro" : "Ativar modo escuro"}
              onClick={() => T(!dark)}
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </header>
        <main
          id="main"
          ref={main}
          tabIndex={-1}
          key={[page, id, anchor].join("/")}
        >
          {snapshot && (
            <div className="notice" role="status">
              {snapshot.mode === "demo"
                ? "Demonstração com dados sintéticos. Consulte o acervo autorizado para uso técnico."
                : "Acervo local de consulta. Confira a revisão na fonte oficial antes de usar."}
            </div>
          )}
          {content}
        </main>
        <nav className="mobileDock" aria-label="Atalhos principais">{sections.flatMap(s=>[...s.items]).filter(([key])=>["home","search","procedures","favorites"].includes(key)).sort((a,b)=>["home","search","procedures","favorites"].indexOf(a[0])-["home","search","procedures","favorites"].indexOf(b[0])).map(([key,,Icon])=><a key={key} href={path(key)} aria-current={active===key?"page":undefined}><Icon size={20}/>{{home:"Início",search:"Busca",procedures:"VSOPs",favorites:"Salvos"}[key as "home"|"search"|"procedures"|"favorites"]}</a>)}</nav><footer>
          <ShieldCheck size={14} /> Ambiente de consulta técnica{" "}
          <span>RME / VCP3</span>
        </footer>
      </div>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
if (location.protocol !== "file:" && "serviceWorker" in navigator)
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  });
