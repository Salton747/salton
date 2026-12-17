"use client";
import { useState } from "react";
import { services } from "@/content/site";
import { getProject } from "@/content/projects";
import { useSite } from "./Experience";
import Board from "./Board";

/** Serviços: cada frente recompõe o quadro de módulos da marca. */
export default function Services() {
  const { go } = useSite();
  const [i, setI] = useState(0);
  const s = services[i];
  return (
    <section className="svc" id="servicos" aria-labelledby="servicos-t">
      <div className="svc__left">
        <h2 id="servicos-t">O que fazemos</h2>
        <div className="svc__names" role="tablist" aria-label="Serviços">
          {services.map((x, n) => (
            <button key={x.id} role="tab" aria-selected={n === i} onPointerEnter={() => setI(n)} onFocus={() => setI(n)} onClick={() => setI(n)}>
              {x.name}
            </button>
          ))}
        </div>
      </div>
      <div className="svc__right" role="tabpanel" aria-live="polite">
        <Board seed={i * 7 + 3} label={`Composição para ${s.name}`} />
        <div className="svc__desc">
          <p className="svc__line">{s.line}</p>
          <p className="svc__items">{s.text}</p>
          <div className="svc__seen">
            <span>Visto em</span>
            {s.projects.map((slug) => (
              <button key={slug} onClick={() => go(slug)}>
                {getProject(slug)?.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
