"use client";
import { useEffect, useRef } from "react";
import { gsap, useGSAP, revealText, setAtmosphere, prefersReduced } from "@/lib/motion";
import { getProject, nextProject, statusLabel, statusHint } from "@/content/projects";
import { asset } from "@/lib/env";
import { useSite } from "./Experience";
import { Browser, PhoneM, useTilt } from "./Devices";
import { Tabs } from "./Presentations";
import { MapArt } from "./MapArt";
import Board from "./Board";
import Contact from "./Contact";
import Footer from "./Footer";

const host = (name: string) => name.toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "") + ".salton";

export default function CaseStudy({ slug }: { slug: string }) {
  const p = getProject(slug)!;
  const nx = nextProject(slug);
  const { go } = useSite();
  const root = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLElement>(null);
  const pending = p.status === "documentacao";
  const desk = p.gallery.filter((g) => g.device === "desktop" && g.src !== p.cover?.desktop);
  const mob = p.gallery.filter((g) => g.device === "mobile");
  const firstM = mob[0]?.src;
  useTilt(head, ".browser", { x: 4, y: -10 }, 10);

  useEffect(() => {
    setAtmosphere(p.theme, 0);
  }, [p]);

  useGSAP(
    () => {
      revealText(root.current!.querySelector(".cs-title"), { type: "chars", scroll: false, delay: 0.25, stagger: 0.03 });
      if (prefersReduced()) return;
      gsap.from(".cs-head__text > *:not(.cs-title)", { y: 18, autoAlpha: 0, stagger: 0.07, delay: 0.55, duration: 1, ease: "expo.out" });
      root.current!.querySelectorAll<HTMLElement>(".cs-reveal").forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(12% 5% 0% 5% round 6px)" }, { clipPath: "inset(0% 0% 0% 0% round 6px)", ease: "none", scrollTrigger: { trigger: el, start: "top 95%", end: "top 45%", scrub: 0.6 } });
      });
      if (root.current!.querySelector(".cs-phones"))
        gsap.from(".cs-phones .phone-m", { yPercent: 25, autoAlpha: 0, stagger: 0.12, duration: 1.3, ease: "expo.out", scrollTrigger: { trigger: ".cs-phones", start: "top 80%", once: true } });
    },
    { scope: root }
  );

  return (
    <div className="cs" ref={root}>
      <header className="cs-head" ref={head}>
        <div className="cs-head__glow" aria-hidden="true" />
        <div className="cs-head__text">
          <button className="cs-back" onClick={() => go(null, "trabalhos")}>
            Voltar aos trabalhos
          </button>
          <h1 className="cs-title">{p.name}</h1>
          <p className="cs-sum">{p.summary}</p>
          <span className={`status status--${p.status}`}>{p.statusDetail}</span>
        </div>
        <div className="cs-head__stage">
          {p.cover ? (
            <>
              <Browser src={p.cover.desktop} video={p.video} url={host(p.name)} live flipTarget eager alt={`${p.name} no computador`} />
              {firstM && <PhoneM src={firstM} alt={`${p.name} no celular`} />}
            </>
          ) : (
            <div className="cs-poster" data-flip-target="">
              {p.illustration === "map" ? <MapArt /> : <Board seed={p.slug.length * 13} label={`Composição gráfica para ${p.name}`} />}
            </div>
          )}
        </div>
      </header>

      <section className="cs-facts" aria-label="Sobre o projeto">
        <p>{pending ? "O estudo de caso deste projeto está em preparação. Conceito, telas e funcionalidades entram aqui com as imagens reais." : p.concept}</p>
        <dl>
          <div>
            <dt>Tipo</dt>
            <dd>{p.category}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{statusLabel[p.status]}</dd>
          </div>
          {p.services.length > 0 && (
            <div>
              <dt>Frentes</dt>
              <dd>{p.services.join(", ")}</dd>
            </div>
          )}
          {p.stack.length > 0 && (
            <div>
              <dt>Tecnologia</dt>
              <dd>{p.stack.join(", ")}</dd>
            </div>
          )}
        </dl>
      </section>

      {!pending && (
        <>
          {p.demo === "tabs" && (
            <section className="cs-demo" aria-label="Demonstração">
              <p className="small">Demonstração com as telas reais. Escolha uma área do sistema.</p>
              <Tabs slug={p.slug} inPage />
            </section>
          )}

          {desk.length > 0 && p.demo !== "tabs" && (
            <section className="cs-screens" aria-label="Telas">
              {desk[0] && (
                <figure className="cs-wide cs-reveal">
                  <Browser src={desk[0].src} url={host(p.name)} alt={desk[0].alt} />
                  {desk[0].caption && <figcaption>{desk[0].caption}</figcaption>}
                </figure>
              )}
              {desk.length > 1 && (
                <div className="cs-pair">
                  {desk.slice(1, 3).map((g) => (
                    <figure key={g.src} className="cs-reveal">
                      <img src={asset(g.src)} alt={g.alt} loading="lazy" />
                      {g.caption && <figcaption>{g.caption}</figcaption>}
                    </figure>
                  ))}
                </div>
              )}
            </section>
          )}

          {mob.length > 0 && (
            <section className="cs-phones" aria-label="Telas no celular">
              {mob.map((g) => (
                <PhoneM key={g.src} src={g.src} alt={g.alt} />
              ))}
            </section>
          )}

          <div className="cs-text">
            <section>
              <h2>Interface</h2>
              <p>{p.interfaceText}</p>
            </section>
            <section>
              <h2>Desenvolvimento</h2>
              <p>{p.development}</p>
              <div className="cs-stack">
                {p.stack.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </section>
            <section>
              <h2>Funcionalidades</h2>
              <ul>
                {p.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </section>
            <p className="cs-note">{p.privacy ?? statusHint[p.status]}</p>
          </div>

          {desk.length > 3 && p.demo !== "tabs" && (
            <section className="cs-screens" aria-label="Mais telas">
              <div className="cs-pair">
                {desk.slice(3, 5).map((g) => (
                  <figure key={g.src} className="cs-reveal">
                    <img src={asset(g.src)} alt={g.alt} loading="lazy" />
                    {g.caption && <figcaption>{g.caption}</figcaption>}
                  </figure>
                ))}
              </div>
            </section>
          )}
        </>
      )}

      <button
        className="next"
        data-present
        onClick={(e) => go(nx.slug, { from: e.currentTarget.querySelector<HTMLElement>("[data-flip-src]") ?? undefined })}
        data-cursor="view"
        data-cursor-label="Próximo projeto"
      >
        <span className="next__text">
          <span className="small">Próximo projeto</span>
          <span className="next__name">{nx.name}</span>
          <span className="small">{nx.category}</span>
        </span>
        {nx.cover && (
          <span className="next__img">
            <img src={asset(nx.cover.desktop)} data-flip-src={asset(nx.cover.desktop)} alt="" loading="lazy" />
          </span>
        )}
      </button>
      <Contact />
      <Footer />
    </div>
  );
}
