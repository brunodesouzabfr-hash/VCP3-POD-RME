// The server and snapshots use the same route names and source identifiers.
import type { Catalog, Doc, Hit } from "./model";

type Row = [Hit, string, string];
export interface Snapshot {
  mode: "portable" | "demo";
  catalog: Catalog;
  items: Record<string, Record<string, unknown>>;
  resources: Record<string, { file?: string; thumb?: string }>;
  rows: Row[];
  stop: string[];
  synonyms: string[][];
}

export let snapshot = (globalThis as { RME_SNAPSHOT?: Snapshot }).RME_SNAPSHOT;
const normalize = (value: string) =>
  value.toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "").match(/[a-z0-9]+/g)?.join(" ") ?? "";
const stop = new Set(snapshot?.stop);
export let openedFolder=false;
export let fieldFiles:File[]=[];

// Only read the expected JSON envelope. Never run imported JavaScript.
export async function openFolder(files:File[]){
  const byPath=new Map(files.map(f=>[f.webkitRelativePath.split("/").slice(1).join("/"),f]));
  const source=byPath.get("VCP3-NAVEGADOR/snapshot.js");
  if(!source||source.size>32*1024*1024)throw Error();
  const text=(await source.text()).trim();
  const prefix="globalThis.RME_SNAPSHOT = ";
  if(!text.startsWith(prefix)||!text.endsWith(";"))throw Error();
  const data:Snapshot=JSON.parse(text.slice(prefix.length,-1));
  if(data.catalog.checks!==undefined&&!Array.isArray(data.catalog.checks))throw Error();
  if(data.mode!=="portable"||![data.rows,data.synonyms,data.stop,data.catalog.equipment,data.catalog.documents,
      data.catalog.media,data.catalog.training,data.catalog.components,data.catalog.failures].every(Array.isArray))throw Error();
  const links=new Map<string,File>();
  for(const entry of Object.values(data.resources)){
    for(const name of Object.values(entry)){
      if(typeof name!=="string"||!/^\.\.\/private\/objects\/[a-f0-9]{64}\.(webp|png|jpg|gif|docx|pdf|zip)$/i.test(name))throw Error();
      const f=byPath.get(name.slice(3));if(!f)throw Error();
      links.set(name,f);
    }
  }
  const urls=new Map<string,string>();
  for(const [key,f] of links) urls.set(key,URL.createObjectURL(f));
  for(const entry of Object.values(data.resources)){
    if(entry.file)entry.file=urls.get(entry.file);
    if(entry.thumb)entry.thumb=urls.get(entry.thumb);
  }
  delete (data as Snapshot & {field?:unknown}).field;
  fieldFiles=[...byPath].filter(([k])=>k.startsWith("VCP3-NAVEGADOR/campo/")).map(([,v])=>v);
  stop.clear();data.stop.forEach(s=>stop.add(s));
  openedFolder=true;
  snapshot=data;
  return data.catalog;
}
const count = (words: Set<string>, values: Set<string>) =>
  [...words].filter((word) => values.has(word)).length;

function search(data: Snapshot, q: string, group: string, kind: string, archive: boolean, limit = 80) {
  const normalized = normalize(q);
  const words = new Set(normalized.split(" ").filter((word) => word && !stop.has(word)));
  if (words.size > 1) for (const word of ["vsop", "sop", "vcp3"]) words.delete(word);
  if (!words.size) return [];
  const extra = new Set(data.synonyms.filter((set) => set.some((word) => words.has(word))).flat());
  for (const word of words) extra.delete(word);
  const sop = /^(?:v?sop(?: vcp3)?) (\d+)$/.exec(normalized);
  const found = new Map<string, { score: number; hit: Hit }>();
  for (const [hit, title, body] of data.rows) {
    const d = hit.kind==="document"?data.items.document?.[hit.id] as Doc|undefined:undefined;
    const historical=hit.archived||d?.revoked===true||[d?.vigencia,d?.status_documental].some(v=>/^(obsolet[ao]|revogad[ao]|revoked|obsolete|arquivad[ao])$/.test(normalize(v||"")));
    if ((group && !hit.group.split(", ").includes(group)) ||
        (kind && hit.kind !== kind) || (historical && !archive)) continue;
    const key = hit.kind + "/" + hit.id;
    if (sop) {
      const doc = data.items.document?.[hit.id] as Doc | undefined;
      const code = doc?.code?.split("-").at(-1);
      if (hit.kind === "document" && code && Number(code) === Number(sop[1]) && !found.has(key)) {
        found.set(key, { score: 100, hit:{...hit,reference:doc?.chunks.find(c=>c.section==="procedimento")?.id||hit.reference} });
      }
      continue;
    }
    const titles = new Set(title.split(" "));
    const bodies = new Set(body.split(" "));
    const all = new Set([...titles, ...bodies]);
    const direct = count(words, all);
    if (!direct && !count(extra, all)) continue;
    let score = direct * 5 + count(words, titles) * 9 + count(extra, titles) * 3 +
      count(extra, bodies) + (title.includes(normalized) ? 20 : 0) + (direct === words.size ? 10 : 0);
    if(hit.kind==="document"){
      const bodyMatches=count(words,bodies);
      score+=bodyMatches*4;
      if(hit.reference.includes("-procedimento-")&&bodyMatches)score+=7;
      if(hit.reference.includes("-rodape-")||hit.reference.includes("-cabecalho-"))score-=6;
    }
    if (score > (found.get(key)?.score ?? -Infinity)) found.set(key, { score, hit });
  }
  const results = [...found.values()];
  if (!sop) results.sort((a, b) => b.score - a.score || a.hit.id.localeCompare(b.hit.id));
  return results.slice(0, limit).map(({ hit }) => hit);
}

export function readSnapshot(data: Snapshot, path: string): unknown {
  const [route, query] = path.split("?", 2);
  const params = new URLSearchParams(query);
  const q = params.get("q") || "";
  const group = params.get("group") || "";
  if (route === "catalog") return data.catalog;
  if (route === "search") return search(data, q, group, params.get("kind") || "", params.get("archive") === "1");
  if (route === "alarms") {
    return data.catalog.failures.filter((item) => item.codigo_alarme_literal &&
      (!group || item.asset_familia === group) && item.codigo_alarme_literal.toLowerCase().includes(q.toLowerCase()));
  }
  if (route === "evidence") {
    return { evidence: search(data, q, group, "document", false, 5).flatMap((hit) => {
      const doc = data.items.document[hit.id] as Doc;
      const chunk = doc.chunks.find((item) => item.id === hit.reference);
      return chunk ? [{ document: doc.id, title: doc.title, code: doc.code, revision: doc.revision,
        date: doc.date, section: chunk.section, lines: chunk.lines, chunk: chunk.id }] : [];
    }) };
  }
  const [kind, id] = route.split("/");
  const item = id && data.items[kind]?.[decodeURIComponent(id)];
  if (item) return item;
  throw new Error("Registro não encontrado neste acervo.");
}
