import { snapshot } from "./snapshot";
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  Layers3,
  LibraryBig,
  ScanLine,
  Workflow,
} from "lucide-react";
import { type Catalog, path, sample, thumb } from "./model";
import { DocRow, Find, MachineCard, Section } from "./common";
export default function Home({ c }: { c: Catalog }) {
  const hero = sample(c, "INFINITRIM");
  const demo = snapshot?.mode === "demo";
  const examples = demo ? ["VSOP-900", "Bancada", "Referência"] : ["Vareo", "VSOP-024", "Sensores"];
  const equipmentIds = demo ? c.equipment.map(({ id }) => id) : ["VAREO", "INFINITRIM", "TITAN", "KOMFI"];
  const documentIds = demo ? c.documents.map(({ id }) => id) : ["D002", "D028", "D055"];
  return (
    <>
      <div className="welcome">
        <div className="eyebrow">
          <i /> CENTRAL RME
        </div>
        <h1>Biblioteca técnica</h1>
        <p>Conhecimento de manutenção da operação Print on Demand.</p>
      </div>
      <section className="hero">
        {hero && (
          <img className="heroPhoto" src={thumb(hero)} alt={hero.description} />
        )}
        <div className="heroShade" />
        <div className="heroContent">
          <div className="heroKicker">
            <span /> CONSULTA AO ACERVO
          </div>
          <h2>
            O que você precisa
            <br />
            encontrar?
          </h2>
          <Find />
          <div className="hints">
            <span>Experimente</span>
            {examples.map((q) => (
              <a key={q} href={path("search", q)}>
                {q}
              </a>
            ))}
          </div>
        </div>
        {hero && (
          <a className="heroCaption" href={path("media", hero.id)}>
            <span /> InfiniTrim <ChevronRight size={13} />
          </a>
        )}
      </section>
      <Section title="Acesso rápido" />
      <div className="quick">
        {[
          {
            to: "procedures",
            title: "Consultar procedimentos",
            sub: "Biblioteca de VSOPs",
            icon: LibraryBig,
            color: "mint",
          },
          {
            to: "diagnosis",
            title: "Investigar uma falha",
            sub: "Consulta guiada por sintomas",
            icon: ScanLine,
            color: "sand",
          },
          {
            to: "map",
            title: "Explorar a linha",
            sub: "Mapa da operação POD",
            icon: Workflow,
            color: "blue",
          },
        ].map((x) => (
          <a href={path(x.to)} key={x.to}>
            <span className={"tileIcon " + x.color}>
              <x.icon size={23} />
            </span>
            <div>
              <strong>{x.title}</strong>
              <small>{x.sub}</small>
            </div>
            <ChevronRight size={15} />
          </a>
        ))}
      </div>
      <Section
        title="Equipamentos em destaque"
        to={path("equipment")}
        label="Ver equipamentos"
      />
      <div className="machines">
        {equipmentIds
          .filter((id) => c.equipment.some((g) => g.id === id))
          .map((id) => (
            <MachineCard key={id} c={c} id={id} />
          ))}
      </div>
      <Section
        title="Procedimentos de referência"
        to={path("procedures")}
        label="Abrir biblioteca"
      />
      <div className="sheet">
        {documentIds
          .map((id) => c.documents.find((d) => d.id === id))
          .filter((d) => !!d)
          .map((d) => (
            <DocRow key={d.id} d={d} />
          ))}
      </div>
    </>
  );
}
