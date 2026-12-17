"use client";
import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { gsap, useGSAP, SplitText, prefersReduced } from "@/lib/motion";
import { useSite } from "./Experience";
import Wordmark from "./Wordmark";
import Work from "./Work";
import Strip from "./Strip";
import Archive from "./Archive";
import Services from "./Services";
import About from "./About";
import Contact from "./Contact";
import Footer from "./Footer";
import { services } from "@/content/site";
import { projects } from "@/content/projects";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

export default function Home() {
  return (
    <>
      <Masthead />
      <Work />
      <Archive />
      <Strip />
      <Services />
      <About />
      <Contact />
      <Footer />
    </>
  );
}

/**
 * Abertura: a marca monumental SALTON (letras reagem ao ponteiro) e, atrás dela,
 * os projetos reais em 3D sobre a trajetória do salto que termina no ponto laranja.
 */
function Masthead() {
  const { introDone, go } = useSite();
  const root = useRef<HTMLElement>(null);
  const word = useRef<HTMLDivElement>(null);
  const [orbit, setOrbit] = useState<string | null>(null);
  const withImages = projects.filter((p) => p.cover || p.illustration).length;

  useGSAP(
    () => {
      if (prefersReduced()) return;
      gsap.set(".mast__word .chi", { yPercent: 105 });
      gsap.set(".mast__word .o i", { scale: 0 });
      gsap.set([".mast__row > *", ".hero__label"], { autoAlpha: 0 });
    },
    { scope: root }
  );

  useGSAP(
    () => {
      if (!introDone || prefersReduced()) return;
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.to(".mast__word .chi", { yPercent: 0, duration: 1.3, stagger: 0.055 }, 0)
        .to(".mast__word .o i", { scale: 1, duration: 1.2, ease: "elastic.out(1,0.5)" }, 0.3)
        .to([".mast__row > *", ".hero__label"], { autoAlpha: 1, duration: 0.9, stagger: 0.08 }, 0.45);
      const split = SplitText.create(".mast__lead", { type: "lines", mask: "lines" });
      tl.from(split.lines, { yPercent: 110, duration: 1.2, stagger: 0.08 }, 0.45);

      // rolagem: a marca sobe devagar enquanto o painel de trabalhos cobre a cena
      gsap.to(".mast", { yPercent: -18, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });

      // letras reagem ao cursor (eixos de largura e peso da fonte variável)
      if (!window.matchMedia("(hover: hover)").matches) return;
      const chars = Array.from(word.current!.querySelectorAll<HTMLElement>(".ch"));
      const set = chars.map((c) => gsap.quickTo(c, "--w", { duration: 0.8, ease: "power3" }));
      const move = (e: PointerEvent) =>
        chars.forEach((c, i) => {
          const r = c.getBoundingClientRect();
          set[i](Math.max(0, 1 - (Math.abs(e.clientX - (r.left + r.width / 2)) / window.innerWidth) * 3.2));
        });
      const leave = () => set.forEach((s) => s(0));
      const el = root.current!;
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      };
    },
    { scope: root, dependencies: [introDone] }
  );

  return (
    <section className="hero dark" id="topo" ref={root} aria-label="Abertura">
      <div className="hero__stick">
        <Scene play={introDone} onOpen={(slug) => go(slug)} onHover={setOrbit} anchor={() => word.current?.querySelector<HTMLElement>(".o") ?? null} />
        <p className="hero__label" aria-live="polite">
          <span className="hero__orbit">{orbit ?? "Projetos reais na trajetória"}</span>
          <span className="small">{orbit ? "Clique para abrir o projeto" : "Passe o mouse ou clique numa tela"}</span>
        </p>
        <header className="mast">
          <Wordmark ref={word} className="mast__word" as="h1" />
          <div className="mast__row">
            <p className="mast__lead">Estúdio digital independente. Design, código e sistemas para marcas prontas para o próximo salto.</p>
            <ul className="mast__svc" aria-label="Serviços">
              {services.map((s) => (
                <li key={s.id}>{s.name}</li>
              ))}
            </ul>
            <div className="mast__act">
              <button className="btn" onClick={() => go(null, "trabalhos")}>
                Ver {withImages} trabalhos
              </button>
              <button className="btn btn--ghost" onClick={() => go(null, "contato")}>
                Iniciar um projeto
              </button>
            </div>
          </div>
        </header>
      </div>
    </section>
  );
}
