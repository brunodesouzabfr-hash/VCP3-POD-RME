/// <reference types="vite/client" />
import francoLogo from "./assets/franco-romeu-logomark.svg?inline";
import { useEffect, useRef, useState } from "react";
import { BrandImage } from "./Brand";
import "./startup.css";

type Props = { ready: boolean; failed: boolean; onComplete: () => void };

export function Startup({ ready, failed, onComplete }: Props) {
  const [minimumElapsed, setMinimumElapsed] = useState(false);
  const finish = useRef(onComplete);
  finish.current = onComplete;

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const minimum = window.setTimeout(() => setMinimumElapsed(true), reduced ? 0 : 900);
    // Never hold navigation hostage to an animation or a slow/failed catalog.
    const deadline = window.setTimeout(() => finish.current(), 2800);
    return () => {
      window.clearTimeout(minimum);
      window.clearTimeout(deadline);
    };
  }, []);
  useEffect(() => {
    if (failed || (ready && minimumElapsed)) finish.current();
  }, [failed, ready, minimumElapsed]);

  return (
    <section className="rmeStartup" aria-label="Abertura VCP3 POD">
      <div className="rmeStartupGrid" aria-hidden="true" />
      <div className="rmeStartupContent">
        <div className="rmeStartupEmblem">
          <div className="rmeStartupRing" aria-hidden="true" />
          <div className="rmeStartupLogo"><BrandImage /></div>
          <div className="rmeStartupScan" aria-hidden="true" />
        </div>
        <p className="rmeStartupSite">VCP3 · GRU9</p>
        <h1>RME Knowledge Engine</h1>
        <p className="rmeStartupLocation">Cajamar, SP · Brasil</p>
        <div className="rmeStartupTrack" aria-hidden="true"><span /></div>
        <p className="rmeStartupStatus" role="status">
          {ready ? "Biblioteca carregada" : "Carregando a biblioteca técnica…"}
        </p>
        <button type="button" className="rmeStartupSkip" onClick={() => finish.current()}>
          Ir ao aplicativo
        </button>
        <div className="rmeStartupCredit"><img src={francoLogo} alt="Logo Franco Romeu"/><div><small>Desenvolvido e criado por</small><strong>FRANCO ROMEU</strong></div></div>
      </div>
    </section>
  );
}
