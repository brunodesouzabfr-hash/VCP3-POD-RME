import { createHash } from "node:crypto";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const equipment = {
  id: "DEMO", modelo: "Bancada de treinamento fictícia", fabricante: "Exemplo",
  funcao: "Demonstrar localização de referências", identificacao: "Equipamento sintético",
  asset_tag: null,
};
const document = {
  id: "DEMO-D01", title: "Roteiro de consulta demonstrativo", group: equipment.id,
  code: "VSOP-900", revision: "DEMO", date: null, archived: false, tags: [],
  alerts: [], versions: [], original: false, path: "Exemplo sintético", sha256: "",
  chunks: [{
    id: "DEMO-C01", section: "treinamento", lines: [1, 1],
    text: "Exemplo fictício. Na biblioteca, pesquise um código, confira a revisão e localize a referência. Este documento não orienta intervenções em equipamentos.",
  }],
};
const training = {
  id: "DEMO-T01", titulo: "Encontrar uma referência", equipamento: equipment.id,
  aprendizado: "Localize VSOP-900 e confira a identificação do documento fictício.",
  observacao_segura: "Exercício de navegação.", escalonamento: "Consulte a fonte oficial para uso operacional.",
  documentos_locais: [{ document_id: document.id, titulo: document.title }], fontes: [],
};
const catalog = { equipment: [equipment], documents: [document], training: [training],
  failures: [], components: [], media: [], offline: false };
const rows = [
  ["document", document, document.title, document.chunks[0].id, "vsop 900 roteiro consulta demonstrativo treinamento"],
  ["equipment", equipment, equipment.modelo, "", "bancada treinamento ficticia"],
  ["training", training, training.titulo, "", "encontrar uma referencia"],
].map(([kind, item, title, reference, text]) => [
  { kind, id: item.id, title, group: equipment.id, reference, archived: false }, text, text,
]);
const snapshot = {
  mode: "demo", catalog, rows, resources: {},
  items: { document: { [document.id]: document }, equipment: { [equipment.id]: equipment },
    training: { [training.id]: training } },
  stop: [], synonyms: [],
};

const dist = "dist-demo";
writeFileSync(join(dist, "snapshot.js"), "globalThis.RME_SNAPSHOT = " + JSON.stringify(snapshot) + ";\n");
const index = join(dist, "index.html");
const html = readFileSync(index, "utf8").replace(
  '<script type="module"', '<script src="/snapshot.js"></script><script type="module"',
);
writeFileSync(index, html);

const urls = ["/", ...readdirSync(dist, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile() && entry.name !== "sw.js")
  .map((entry) => "/" + join(entry.parentPath, entry.name).slice(dist.length + 1)).sort()];
const hash = createHash("sha256");
for (const url of urls) hash.update(readFileSync(join(dist, url === "/" ? "index.html" : url)));
const version = "rme-demo-" + hash.digest("hex").slice(0, 16);
writeFileSync(join(dist, "sw.js"), `
const version = ${JSON.stringify(version)};
const urls = ${JSON.stringify(urls)};
self.addEventListener("install", event => event.waitUntil(
  caches.open(version).then(cache => cache.addAll(urls)).then(() => self.skipWaiting())
));
self.addEventListener("activate", event => event.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith("rme-demo-") && key !== version)
    .map(key => caches.delete(key)))).then(() => self.clients.claim())
));
self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);
  if (event.request.method === "GET" && url.origin === self.location.origin && !url.search && urls.includes(url.pathname)) {
    event.respondWith(caches.open(version).then(async cache => (await cache.match(url.pathname)) || fetch(event.request)));
  }
});
`);
