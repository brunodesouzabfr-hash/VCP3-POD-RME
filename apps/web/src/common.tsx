import React, { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Box,
  ChevronRight,
  FileText,
  Search,
  ShieldCheck,
} from "lucide-react";
import {
  type Catalog,
  type Doc,
  type Media,
  type SourceRef,
  display,
  format,
  path,
  sample,
  thumb,
} from "./model";
export function Find({
  catalog,
  initial = "",
  label = "Buscar no acervo",
  onFind,
}: {
  catalog?: Catalog;
  initial?: string;
  label?: string;
  onFind?: (s: string) => void;
}) {
  const [v, set] = useState(initial);
  const key="rme-search-session";
  const [recent,setRecent]=useState<string[]>(()=>{
    try {const data=JSON.parse(sessionStorage.getItem(key)||"[]");return Array.isArray(data)?data.filter(x=>typeof x==="string").slice(0,5):[]}catch{return []}
  });
  function remember(value:string){
    const list=value?[value,...recent.filter(x=>x!==value)].slice(0,5):[];
    setRecent(list);
    try{sessionStorage.setItem(key,JSON.stringify(list))}catch{/* memory only */}
  }
  const norm=(t:string)=>t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]/g,"");
  const q=norm(v);
  const words=catalog?[...catalog.equipment.flatMap(e=>[e.id,e.modelo]),...catalog.documents.filter(d=>!d.archived).flatMap(d=>[d.code||"",d.title]),...catalog.components.map(x=>x.componente)]:[];
  function rank(t:string){
    const k=norm(t);
    if(k===q)return 0;
    if(k.includes(q))return 1;
    if(q.length<4||/\d/.test(q))return 3;
    for(let i=0;i<q.length;i++){
      const prefix=q.slice(0,i),suffix=q.slice(i+1);
      if(k.startsWith(prefix+suffix)||(k.startsWith(prefix)&&k.slice(i+1).startsWith(suffix)))return 2;
    }
    return 3;
  }
  const suggestions=q.length>=2?[...new Set(words.filter(Boolean))].map(t=>({t,r:rank(t)})).filter(x=>x.r<3&&x.t!==v).sort((a,b)=>a.r-b.r).slice(0,4):[];
  return (<>
    <form
      className="find"
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        if(v.trim() && catalog)remember(v.trim());
        if (v.trim())
          (onFind || ((s) => (location.hash = path("search", s))))(v.trim());
      }}
    >
      <Search size={21} />
      <input
        aria-label={label}
        placeholder="Equipamento, erro ou VSOP"
        value={v}
        onChange={(e) => set(e.target.value)}
        required
      />
      <button aria-label="Pesquisar">
        <ArrowRight size={19} />
      </button>
    </form>
    {catalog&&v!==initial&&suggestions.length>0&&<nav className="recent" aria-label="Sugestões">{suggestions.map(({t})=><a key={t} onClick={()=>remember(t)} href={path("search",t)}>{t}</a>)}</nav>}
    {catalog&&recent.length>0&&(!v||initial===v)&&<details><summary>Buscas desta sessão</summary><div className="recent">{recent.map(t=><a key={t} href={path("search",t)}>{t}</a>)}<button onClick={()=>remember("")}>Limpar histórico</button></div></details>}
    </>
  );
}
export function Head({ title, sub }: { title: string; sub?: string }) {
  return (
    <header className="pagehead">
      <h1>{title}</h1>
      {sub && <p>{sub}</p>}
    </header>
  );
}
export function Section({
  title,
  to,
  label,
}: {
  title: string;
  to?: string;
  label?: string;
}) {
  return (
    <div className="section">
      <h2>{title}</h2>
      {to && (
        <a href={to}>
          {label || "Ver todos"} <ArrowRight size={15} />
        </a>
      )}
    </div>
  );
}
export function Empty({ children }: { children: React.ReactNode }) {
  return <div className="empty">{children}</div>;
}
export function Notice() {
  return (
    <aside className="notice">
      <ShieldCheck size={20} />
      <span>
        Consulta técnica. Confirme modelo, vigência e autorização antes de
        qualquer intervenção.
      </span>
    </aside>
  );
}
export function GroupSelect({
  c,
  value,
  onChange,
}: {
  c: Catalog;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <select
      aria-label="Filtrar por equipamento"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="">Todos os equipamentos</option>
      {[
        ...new Set([
          ...c.equipment.map((g) => g.id),
          ...c.documents.map((d) => d.group),
          ...c.media.flatMap((m) => m.groups),
          ...c.training.map((r) => r.equipamento),
        ]),
      ]
        .sort()
        .map((g) => (
          <option key={g} value={g}>
            {display(g)}
          </option>
        ))}
    </select>
  );
}
export const CatalogContext=React.createContext<Catalog|undefined>(undefined);
export function MachineThumb({id}:{id:string}){
  const c=React.useContext(CatalogContext);
  const m=c&&sample(c,id);
  return m?<img className="machineThumb" src={thumb(m)} loading="lazy" alt={m.description}/>:null;
}
export function MachineCard({ c, id }: { c: Catalog; id: string }) {
  const m = sample(c, id);
  const g = c.equipment.find((g) => g.id === id)!;
  return (
    <a className="machine" href={path("equipment", id)}>
      {m ? (
        <img src={thumb(m)} alt={m.description} loading="lazy" />
      ) : (
        <div className="noimage">
          <Box size={32} /><span>Foto pendente</span>
        </div>
      )}
      <div className="machinebody">
        <small>{g.fabricante}</small>
        <h3>
          {display(id)} <ArrowUpRight size={16} />
        </h3>
        <span>{format(g.funcao)}</span>
      </div>
    </a>
  );
}
export function DocRow({
  d,
  bookmarked = false,
}: {
  d: Doc;
  bookmarked?: boolean;
}) {
  return (
    <a className="row" href={path("document", d.id)}><MachineThumb id={d.group}/>
      <span className="rowIcon">
        <FileText size={20} />
      </span>
      <span className="grow">
        <small>
          {d.code || d.id} · {display(d.group)}
          {d.archived ? " · Arquivado" : ""}
        </small>
        <strong>{format(d.title)}</strong>
      </span>
      {bookmarked && <Bookmark size={16} />}
      <ChevronRight size={16} />
    </a>
  );
}
export function Refs({ refs }: { refs: SourceRef[] }) {
  return (
    <div className="refs">
      {refs?.length ? (
        refs.map((r, i) => (
          <a
            href={path("document", r.document_id, r.chunks?.[0]?.chunk_id)}
            key={i}
          >
            <FileText size={16} />
            {r.document_id} · {format(r.titulo)}
            <ArrowUpRight size={14} />
          </a>
        ))
      ) : (
        <p>Referência VSOP específica pendente.</p>
      )}
    </div>
  );
}
export function MediaCard({ m }: { m: Media }) {
  return (
    <a href={path("media", m.id)} className="mediaCard">
      <img loading="lazy" src={thumb(m)} alt={m.description} />
      <div>
        <small>
          {m.photo || m.groups[0]} · {m.kind === "video" ? "Vídeo" : "Imagem"}
        </small>
        <strong>{m.description}</strong>
      </div>
    </a>
  );
}
export function More({
  total,
  n,
  set,
}: {
  total: number;
  n: number;
  set: (n: number) => void;
}) {
  return total > n ? (
    <button className="secondary more" onClick={() => set(n + 24)}>
      Mostrar mais · {n} de {total}
    </button>
  ) : null;
}
