import {Mentor} from "./Mentor";
import {Brain} from "lucide-react";
import {MaintenanceCenter} from "./MaintenanceCenter";
import {Wrench} from "lucide-react";
import {SolutionCenter} from "./TechnicalCenter";
import {TechnicalRegister} from "./TechnicalRegister";
import {Startup} from "./Startup";
import { developmentBacklog } from "./developmentBacklog";
import { snapshot,openFolder,openedFolder } from "./snapshot";
import {BrandImage,BrandImport} from "./Brand";
import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Activity, Camera, QrCode, ListChecks, Stethoscope,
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

  MessageSquareText,
  Moon,
  Network,

  Radio,
  ScanLine,
  Search,
  ShieldCheck,
  Sun,
  WifiOff,
  X,
} from "lucide-react";
import Home from "./home";
import { type Catalog, type Doc, display, format, get, path } from "./model";
import { CatalogContext, MachineThumb, DocRow, Empty, Head, Section } from "./common";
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
import "./mobile.css";
import {Scanner} from "./Scanner";
import {Field} from "./Field";
import {Rounds,ShiftGate,currentTeam,type Team} from "./Shift";
const sections = [
  {
    label: "ESPAÇO DE TRABALHO",
    items: [
      ["home", "Visão geral", House],
      ["rounds", "Ronda diária", ShieldCheck],
      ["maintenance", "Serviços de manutenção", Wrench],
      ["mentor", "Mentor RME", Brain],
      ["search", "Pesquisa universal", Search],
      ["favorites", "Salvos e histórico", Bookmark],
      ["backlog", "Pendências do projeto", ListChecks],
    ],
  },
  {
    label: "ACERVO TÉCNICO",
    items: [
      ["equipment", "Equipamentos", Boxes],
      ["procedures", "Procedimentos", FileText],
      ["field", "Imagens de campo", Camera],
      ["scan","Escanear",QrCode],
      ["gallery", "Multimídia", Images],
      ["map", "Mapa operacional", Network],
    ],
  },
  {
    label: "ASSISTÊNCIA",
    items: [
      ["diagnosis", "Diagnóstico guiado", Stethoscope],
      ["solutions", "Soluções e VSOPs", BookMarked],
      ["technical", "Segurança e pendências", ShieldCheck],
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
        sub="Cópias textuais locais. A data da cópia não confirma a vigência."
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
                {x.id} · {format(x.title)}<br/><small>{x.group} · Rev. {x.revision || "pendente"} · {x.savedAt ? "Cópia de "+new Date(x.savedAt).toLocaleString("pt-BR") : "Data da cópia desconhecida"}</small>
              </button>
              <button
                onClick={async () => {
                  try {await removeDoc(x.id); I("");} catch {E("Não foi possível excluir a cópia.");return}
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

function DevelopmentBacklog(){
  const [filter,F]=useState("abertos");
  const [query,Q]=useState("");
  const open=developmentBacklog.filter(x=>!["PASS","N/A"].includes(x.status));
  const visible=developmentBacklog.filter(x=>(filter==="todos"||filter==="abertos"&&!["PASS","N/A"].includes(x.status)||x.status===filter)&& (x.id+" "+x.title).toLowerCase().includes(query.toLowerCase()));
  return <><Head title="Pendências do projeto" sub="Backlog de desenvolvimento versionado — não é checklist operacional."/>
  <p className="notice">Matriz de desenvolvimento · {developmentBacklog.length} requisitos, {open.length} abertos. Status sujeitos a nova validação. Alterações somente por revisão Git.</p>
  <label>Buscar requisito <input value={query} onChange={e=>Q(e.target.value)}/></label>{" "}
  <label>Estado <select value={filter} onChange={e=>F(e.target.value)}>{["abertos","todos","NÃO VERIFICADO","PARCIAL","FAIL","BLOQUEADO","PASS","N/A"].map(x=><option key={x}>{x}</option>)}</select></label>
  <p role="status">{visible.length} resultados</p>
  <div className="sheet">{visible.map(x=><details key={x.id}><summary>{x.id} · {x.priority} · {x.status} — {x.title}</summary><p>{x.acceptance}</p><small>Origem · {x.checklist_ref}</small></details>)}</div>
  </>;
}
function App() {
  const [[view = "home", id, anchor], setRoute] = useState(route);
  const page = view || "home";
  const [team,setTeam]=useState<Team|null>(currentTeam);
  const [switching,switchTeam]=useState(false);
  const [c, C] = useState<Catalog>(),
    [error, E] = useState(""),
    [opening, setOpening] = useState(true),
    [online, setOnline] = useState(navigator.onLine),
    [dark, T] = useState(localStorage.getItem("rme-theme") === "dark"),
    [marks, B] = useState(() => stored("marks")),
    [history, H] = useState(() => stored("recent"));
  const [folderStatus,status]=useState("");
  const main = useRef<HTMLElement>(null);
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
  const active = owner[page] || page;
  useEffect(() => {
    const link=document.querySelector<HTMLElement>('.tabRail [aria-current]');
    const rail=link?.parentElement;
    if(link && rail && link.offsetWidth) rail.scrollLeft+=link.getBoundingClientRect().left-(rail.clientWidth-link.offsetWidth)/2;
  }, [active,opening]);
  useEffect(()=>{
    const sync=()=>setOnline(navigator.onLine);
    window.addEventListener("online",sync);
    window.addEventListener("offline",sync);
    return ()=>{window.removeEventListener("online",sync);window.removeEventListener("offline",sync)};
  },[]);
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
      case "rounds": content=team&&!opening?<Rounds team={team} initial={id} initialIncident={anchor==="incident"} initialService={anchor?.startsWith("service")?anchor:undefined} c={c}/>:null;break;
      case "mentor": content=team&&!opening?<Mentor c={c} team={team} initial={id} anchor={anchor}/>:null;break;
      case "maintenance": content=<MaintenanceCenter c={c} initial={id}/>;break;
      case "solutions": content=<SolutionCenter c={c} initial={id}/>;break;
      case "technical": content=<TechnicalRegister c={c} initial={id}/>;break;
      case "scan": content=<Scanner c={c}/>; break;
      case "field": content=<Field/>; break;
      case "home":
        content = <Home c={c} />;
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
        content = <FailurePage c={c} id={id} />;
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
  const group = page==="document"?c?.documents.find(d=>d.id===id)?.group:
    page==="failure"?c?.failures.find(d=>d.id===id)?.asset_familia:
    page==="component"?c?.components.find(d=>d.id===id)?.asset_familia:
    page==="training"?c?.training.find(d=>d.id===id)?.equipamento:
    ["equipment","training-group","solutions","technical","diagnosis","alarms","maintenance","rounds","mentor"].includes(page)&&id!=="all"?id:undefined;
  const tabs:Record<string,string>={home:"Início",equipment:"Máquinas",rounds:"Ronda",maintenance:"Manutenção",mentor:"Mentor",procedures:"VSOPs",solutions:"Soluções",diagnosis:"Diagnóstico",technical:"Segurança",gallery:"Galeria",field:"Campo",training:"Cursos",map:"Mapa",alarms:"Alarmes",ask:"Consultar",favorites:"Salvos",search:"Busca",scan:"Escanear",backlog:"Pendências"};
  const tabOrder=Object.keys(tabs);
  return (
    <CatalogContext.Provider value={c}>
      {opening && <Startup ready={!!c} failed={!!error} onComplete={()=>setOpening(false)}/>}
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
      {!opening && c && (!team||switching) && <ShiftGate manual={switching} choose={t=>{setTeam(t);switchTeam(false)}}/>}
      <div className="app" inert={opening||!!c&&(!team||switching)}>
        <header className="topbar" data-team={team||undefined}>
          <a className="topLogo" href={path("home")}><BrandImage/><strong>VCP3 <em>POD</em></strong></a>
          <div className="right">
            {team&&<button className="teamBtn" aria-label={"Trocar turno "+team} onClick={()=>switchTeam(true)}>{team}</button>}
            <span className="network" role="status">
              {location.protocol==="file:"?"Local":online?"Online":"Sem rede"}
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
        <div className="tabFrame"><nav className="tabRail" aria-label="Funções">
          {sections.flatMap(s=>[...s.items]).sort((a,b)=>tabOrder.indexOf(a[0])-tabOrder.indexOf(b[0])).map(([k,title,Icon])=>{
            const scoped=["procedures","gallery","diagnosis","solutions","technical","alarms","ask","training","maintenance","rounds","mentor"].includes(k)&&group;
            return <a key={k} data-dock={["home","search","scan","diagnosis","favorites"].includes(k)||undefined} aria-current={active===k?"page":undefined} title={title}
              href={path(scoped&&k==="training"?"training-group":k,scoped||undefined)}><Icon size={18}/>{tabs[k]}</a>
          })}
        </nav>
        <button className="nextTab" aria-label="Mostrar próximas abas" onClick={e=>{
          const rail=e.currentTarget.previousElementSibling as HTMLElement;
          const end=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2;
          rail.scrollTo({left:end?0:rail.scrollLeft+rail.clientWidth,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
        }}><ChevronRight size={20}/></button></div>
        <main
          id="main"
          ref={main}
          tabIndex={-1}
          key={[page, id, anchor].join("/")}
        >
          {snapshot && (
            <div className="notice" role="status">
              {snapshot.mode === "demo"
                ? "Demonstração com dados sintéticos · Sem uso operacional."
                : "Consulta técnica · Confira a revisão na fonte oficial."}
            </div>
          )}
          {snapshot?.mode==="demo"&&page==="home"&&<details className="sourcePicker">
            <summary><FolderOpen size={20}/> Usar meu acervo local</summary>
            <p>Selecione a pasta extraída que contém VCP3-NAVEGADOR e private. Apenas pacotes confiáveis. A leitura é feita no navegador, sem enviar os arquivos ao servidor.</p>
            <input type="file" aria-label="Pasta do pacote" {...{webkitdirectory:""}} onChange={async e=>{
              const el=e.currentTarget;el.disabled=true;status("Lendo acervo…");
              try{const catalog=await openFolder(Array.from(el.files||[]));C(catalog);status("")}
              catch{status("Confira se o pacote está completo, incluindo private/objects e VCP3-NAVEGADOR/snapshot.js.")}
              finally{el.disabled=false;el.value=""}
            }}/><span role="status">{folderStatus}</span>
          </details>}
          {openedFolder&&<button onClick={()=>{sessionStorage.removeItem("rme-search-session");sessionStorage.removeItem("recent");sessionStorage.removeItem("marks");location.replace(location.pathname);location.reload()}}>Fechar acervo local</button>}
          {group&&page!=="equipment"&&<a className="contextRow" href={path("equipment",group)}><MachineThumb id={group}/>{display(group)} · Abrir ficha</a>}
          {content}
          {page==="home"&&<details className="brandSettings"><summary>Identidade visual</summary><BrandImport/></details>}
        </main>
        <nav className="mobileDock" aria-label="Atalhos principais">{sections.flatMap(s=>[...s.items]).filter(([key])=>["home","search","scan","diagnosis","favorites"].includes(key)).sort((a,b)=>["home","search","scan","diagnosis","favorites"].indexOf(a[0])-["home","search","scan","diagnosis","favorites"].indexOf(b[0])).map(([key,,Icon])=><a key={key} href={path(key)} aria-current={active===key?"page":undefined}><Icon size={20}/>{{home:"Início",search:"Busca",scan:"Escanear",diagnosis:"Falha",favorites:"Salvos"}[key as "home"|"search"|"scan"|"diagnosis"|"favorites"]}</a>)}</nav><footer>
          <ShieldCheck size={14} /> Ambiente de consulta técnica{" "}
          <span>RME / VCP3</span>
        </footer>
      </div>
    </CatalogContext.Provider>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
if (location.protocol !== "file:" && "serviceWorker" in navigator)
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  });
