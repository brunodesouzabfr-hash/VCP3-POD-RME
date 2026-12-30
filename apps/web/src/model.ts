import { readSnapshot, snapshot } from "./snapshot";

export interface Equipment {
  id: string;
  modelo: string;
  fabricante: string;
  funcao: string;
  identificacao: string;
  asset_tag: string | null;
}
export interface Chunk {
  id: string;
  section: string;
  text: string;
  lines: number[];
}
export interface Doc {
  savedAt?: string;
  id: string;
  title: string;
  group: string;
  code: string | null;
  revision: string | null;
  date: string | null;
  archived: boolean;
  revoked?: boolean;
  vigencia?: string;
  status_documental?: string;
  tags: string[];
  alerts: string[];
  versions: string[];
  original: boolean;
  path: string;
  sha256: string;
  chunks: Chunk[];
}
export interface Media {
  id: string;
  description: string;
  groups: string[];
  docs: string[];
  kind: string;
  curated: boolean;
  photo?: string;
  source: string;
}
export interface SourceRef {
  document_id: string;
  titulo: string;
  chunks?: { chunk_id: string }[];
}
export interface Failure {
  id: string;
  sintoma: string;
  asset_familia: string;
  codigo_alarme_literal: string | null;
  hipoteses: string;
  evidencia_segura: string;
  roteamento: string;
  referencias_locais: SourceRef[];
}
export interface Training {
  id: string;
  titulo: string;
  equipamento: string;
  aprendizado: string;
  observacao_segura: string;
  escalonamento: string;
  documentos_locais: SourceRef[];
  fontes: string[];
}
export interface Component {
  id: string;
  componente: string;
  asset_familia: string;
  coleta_pendente: string;
  part_number: string | null;
  referencias_locais: SourceRef[];
}
export interface MaintenanceCheck {
  id: string; asset_familia: string; periodicidade: string; tarefa: string;
  criterio_de_registro: string; papel_proposto: string; tipo: string;
  referencias_locais: SourceRef[]; frequencia_origem: string; status: string;
  permitir_execucao: boolean;
}
export interface Catalog {
  equipment: Equipment[];
  documents: Doc[];
  media: Media[];
  training: Training[];
  failures: Failure[];
  components: Component[];
  checks?: MaintenanceCheck[];
  offline: boolean;
}
export interface Hit {
  kind: string;
  id: string;
  title: string;
  group: string;
  reference: string;
  archived: boolean;
}
export interface Evidence {
  document: string;
  title: string;
  code: string;
  revision: string;
  date: string;
  section: string;
  chunk: string;
  lines: number[];
}
export interface RetrievalProvider {
  retrieve(query: string, group: string): Promise<{ evidence: Evidence[] }>;
}
export async function get<T>(path: string): Promise<T> {
  if (snapshot) return readSnapshot(snapshot, path) as T;
  const r = await fetch("/api/v1/" + path);
  if (!r.ok)
    throw new Error(
      r.status === 503
        ? "A base privada precisa ser importada."
        : "A consulta local está indisponível.",
    );
  return r.json();
}
export const localProvider: RetrievalProvider = {
  retrieve: (q, group) => get("evidence?" + new URLSearchParams({ q, group })),
};
export const path = (view: string, id?: string, extra?: string) =>
  "#/" +
  [view, id, extra]
    .filter(Boolean)
    .map((s) => encodeURIComponent(s!))
    .join("/");
export const format = (s: string | null | undefined) =>
  s
    ? s === s.toUpperCase()
      ? s.charAt(0) + s.slice(1).toLocaleLowerCase("pt-BR")
      : s
    : "Pendente de confirmação";
export const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
export function isHistorical(d:Pick<Doc,"archived"|"revoked"|"vigencia"|"status_documental">) {
  return d.archived||d.revoked===true||[d.vigencia,d.status_documental].some(v=>/^(obsolet[ao]|revogad[ao]|revoked|obsolete|arquivad[ao])$/.test(norm(v||"").trim()));
}
export const types: Record<string, string> = {
  document: "Procedimento",
  equipment: "Equipamento",
  failure: "Hipótese documental",
  training: "Trilha",
  component: "Componente",
  media: "Mídia",
};
export const names: Record<string, string> = {
  VAREO: "Vareo PRO",
  INFINITRIM: "InfiniTrim",
  TITAN: "Titan 265TC",
  KOMFI: "Komfi AMIGA 52",
  CANON: "Canon V1350",
  SMIPACK: "SMIPACK HSL500",
};
export const display = (id: string) => names[id] || format(id);
export const sectionNames: Record<string, string> = {
  cabecalho: "Identificação",
  metadados: "Detalhes do SOP",
  avaliacao_risco: "Avaliação de risco",
  seguranca: "Segurança",
  ptw_hro: "PTW e HRO",
  rodape: "Rodapé",
  procedimento: "Procedimento",
  informacoes_adicionais: "Informações adicionais",
  ferramentas: "Ferramentas",
  emergencia: "Emergência",
  conclusao: "Conclusão",
  treinamento: "Treinamento",
};
export function sample(c: Catalog, id: string) {
  const map: Record<string, string> = {
    VAREO: "F01",
    TITAN: "I37",
    INFINITRIM: "F02",
    KOMFI: "F03",
    CANON: "F05",
    SMIPACK: "F06",
    ROBATECH: "F07",
    ESTA: "F08",
    TRANSPORTE: "F09",
  };
  return c.media.find((m) => m.photo === map[id] && !!m.photo && m.groups.includes(id));
}
export function resource(id: string, kind: "file" | "thumb" = "file") {
  return snapshot
    ? snapshot.resources[id]?.[kind] ?? snapshot.resources[id]?.file
    : "/api/v1/" + kind + "/" + encodeURIComponent(id);
}
export const thumb = (m: Media) => resource(m.id, "thumb");
