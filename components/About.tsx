"use client";
import { useRef } from "react";
import { gsap, useGSAP, revealText, prefersReduced } from "@/lib/motion";

const principles = [
  { t: "Autoral, não em série", d: "Cada projeto parte de uma direção de arte própria, nunca de um molde reaproveitado." },
  { t: "Design e código juntos", d: "Quem desenha também constrói. A ideia não se perde no caminho até a tela." },
  { t: "Honestidade de produto", d: "Conceito é chamado de conceito. Dado de exemplo é marcado como exemplo." },
];
const steps = [
  { t: "Imersão", d: "Entender o negócio, a rotina de quem usa e o que precisa mudar." },
  { t: "Direção", d: "Conceito, linguagem visual e arquitetura antes da primeira tela." },
  { t: "Construção", d: "Interface e código em ciclos curtos, revisados no computador e no celular." },
  { t: "Lançamento", d: "Publicação, ajustes finos e estrutura pronta para crescer." },
];

export default function About() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      revealText(root.current!.querySelector(".studio__big"), { type: "lines", start: "top 85%" });
      if (prefersReduced()) return;
      const path = root.current!.querySelector<SVGPathElement>(".leap .draw")!;
      const len = path.getTotalLength();
      gsap.fromTo(path, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: ".leap", start: "top 85%", end: "bottom 65%", scrub: 1 } });
      gsap.from(".leap circle", { scale: 0, transformOrigin: "50% 50%", stagger: 0.25, ease: "back.out(3)", scrollTrigger: { trigger: ".leap", start: "top 80%", end: "bottom 65%", scrub: 1 } });
    },
    { scope: root }
  );
  const W = 1200, Hh = 120;
  const pts = [0.08, 0.36, 0.64, 0.92].map((u) => [u * W, Hh + 20 - 4 * Hh * u * (1 - u)]);
  return (
    <section className="studio dark" id="estudio" ref={root} aria-label="Estúdio">
      <p className="studio__big">
        A SALTON é um estúdio digital independente. Desenhamos e construímos sites, sistemas e automações com o cuidado de quem assina cada detalhe.
      </p>
      <div className="studio__principles">
        {principles.map((p) => (
          <div key={p.t}>
            <h3>{p.t}</h3>
            <p>{p.d}</p>
          </div>
        ))}
      </div>
      <div className="leap">
        <p className="small" style={{ margin: "0 0 14px" }}>Como um projeto anda</p>
        <svg viewBox={`0 0 ${W} ${Hh + 40}`} aria-hidden="true">
          <path d={`M0 ${Hh + 20} Q ${W / 2} ${-Hh + 20} ${W} ${Hh + 20}`} />
          <path className="draw" d={`M0 ${Hh + 20} Q ${W / 2} ${-Hh + 20} ${W} ${Hh + 20}`} />
          {pts.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i === 3 ? 11 : 7} fill={i === 3 ? "var(--sinal)" : "var(--fg)"} />
          ))}
        </svg>
        <ol className="leap__steps" style={{ listStyle: "none", padding: 0, margin: "14px 0 0" }}>
          {steps.map((s, i) => (
            <li key={s.t}>
              <span>{i + 1}</span>
              <b>{s.t}</b>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
