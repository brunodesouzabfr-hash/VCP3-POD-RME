import { snapshot } from "./snapshot";
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  Layers3,
  LibraryBig,
  ScanLine,
  Workflow,
  Wrench,
  AlertTriangle,
  Brain,
  ClipboardList,
} from "lucide-react";
import { type Catalog, path, sample, thumb } from "./model";
import { DocRow, Find, MachineCard, Section } from "./common";
export default function Home({ c }: { c: Catalog }) {

  const demo = snapshot?.mode === "demo";
  const examples = demo ? ["VSOP-900", "Bancada", "Referência"] : ["Vareo", "VSOP-024", "Sensores"];
  const equipmentIds = demo ? c.equipment.map(({ id }) => id) : ["VAREO", "INFINITRIM", "TITAN", "KOMFI", "CANON", "SMIPACK","ROBATECH","ESTA"];
  const documentIds = demo ? c.documents.map(({ id }) => id) : ["D002", "D028", "D055"];
  return (
    <>
      <div className="welcome">
        <div><div className="eyebrow"><i/> RME · PRINT ON DEMAND</div><h1>Biblioteca técnica</h1></div>
        <Find catalog={c}/>
      </div>
      <Section title="Selecione a máquina" to={path("equipment")} label="Ver todas"/>
      <div className="machines chooser">
        {equipmentIds.filter(id=>c.equipment.some(e=>e.id===id)).map(id=><MachineCard key={id} c={c} id={id}/>)}
      </div>
      <Section title="Acesso rápido" />
      <div className="quick">
        {[
          {
            to: "procedures",
            title: "VSOPs",
            sub: "Biblioteca de VSOPs",
            icon: LibraryBig,
            color: "mint",
          },
          {
            to: "solutions",
            title: "Soluções e VSOPs",
            sub: "Pesquisa direta por sintomas e códigos",
            icon: ScanLine,
            color: "sand",
          },
          {to:"mentor/all/journey",title:"Jornada do turno",sub:"Rotina e passagem de turno",icon:ClipboardList,color:"blue"},
          {to:"mentor/all/playbooks",title:"Mentor RME",sub:"Playbooks e lições aprendidas",icon:Brain,color:"mint"},
          {to:"maintenance", title:"Manutenção",sub:"Serviços e rotinas por máquina",icon:Wrench,color:"blue"},
          {to:"rounds/all/incident",title:"Auditar erro simples",sub:"Registrar desvio, código e evidência",icon:AlertTriangle,color:"sand"},
          {
            to: "map",
            title: "Mapa POD",
            sub: "Mapa da operação POD",
            icon: Workflow,
            color: "blue",
          },
        ].map((x) => (
          <a href={x.to.includes("/")?"#/"+x.to:path(x.to)} key={x.to}>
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
      <nav className="recent examples" aria-label="Exemplos de busca">{examples.map(q=><a key={q} href={path("search",q)}>{q}</a>)}</nav>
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
