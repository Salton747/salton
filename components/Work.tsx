"use client";
import { useRef, useState } from "react";
import { gsap, useGSAP, prefersReduced } from "@/lib/motion";
import { projects, getProject, statusLabel, type Project } from "@/content/projects";
import { asset } from "@/lib/env";
import { useSite } from "./Experience";
import { Cinema, Spread, Graphic, Float, Tabs, Iso, Device } from "./Presentations";

const withImages = projects.filter((p) => p.cover || p.illustration);

/**
 * Composição da galeria. Cada projeto tem sua forma de apresentação (project.present);
 * projetos novos com imagem entram no fim como "device".
 */
const rows: { kind: "single" | "pair"; slugs: string[] }[] = [
  { kind: "single", slugs: ["helitcar"] },
  { kind: "pair", slugs: ["atelie-77", "franca-maps"] },
  { kind: "single", slugs: ["nexa"] },
  { kind: "single", slugs: ["franca-360"] },
  { kind: "pair", slugs: ["cotador-franca", "zapconnect"] },
];
const placed = new Set(rows.flatMap((r) => r.slugs));
const extra = withImages.filter((p) => !placed.has(p.slug));

function Present({ p }: { p: Project }) {
  switch (p.present) {
    case "cinema":
      return <Cinema slug={p.slug} />;
    case "spread":
      return <Spread slug={p.slug} />;
    case "graphic":
      return <Graphic slug={p.slug} />;
    case "float":
      return <Float slug={p.slug} />;
    case "tabs":
      return <Tabs slug={p.slug} />;
    case "iso":
      return <Iso slug={p.slug} />;
    default:
      return <Device slug={p.slug} />;
  }
}

export default function Work() {
  const [mode, setMode] = useState<"galeria" | "lista">("galeria");
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReduced()) return;
      // o painel claro sobe sobre a cena escura
      gsap.fromTo(
        root.current,
        { clipPath: "inset(0% 3% 0% 3% round 28px 28px 0 0)" },
        { clipPath: "inset(0% 0% 0% 0% round 28px 28px 0 0)", ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 30%", scrub: true } }
      );
      root.current!.querySelectorAll<HTMLElement>("[data-present]").forEach((el) => {
        gsap.from(el, { y: 30, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 55%", scrub: 0.6 } });
      });
    },
    { scope: root, dependencies: [mode] }
  );

  return (
    <section className="work light" id="trabalhos" ref={root} aria-labelledby="trabalhos-t">
      <div className="work__head">
        <h2 id="trabalhos-t">Trabalhos selecionados</h2>
        <p className="work__intro">
          Sites, sistemas e identidades que desenhamos e construímos. Cada projeto indica se é conceito, projeto real ou sistema interno.
        </p>
        <div className="toggle" role="group" aria-label="Modo de visualização">
          <button aria-pressed={mode === "galeria"} onClick={() => setMode("galeria")}>
            Galeria
          </button>
          <button aria-pressed={mode === "lista"} onClick={() => setMode("lista")}>
            Lista
          </button>
        </div>
      </div>

      {mode === "galeria" ? (
        <>
          <div className="gal">
            {rows.map((r, i) =>
              r.kind === "single" ? (
                <Present key={i} p={getProject(r.slugs[0])!} />
              ) : (
                <div className="gal__pair" key={i}>
                  {r.slugs.map((s) => (
                    <Present key={s} p={getProject(s)!} />
                  ))}
                </div>
              )
            )}
            {extra.map((p) => (
              <div className="gal__pair" key={p.slug}>
                <Present p={p} />
              </div>
            ))}
          </div>
        </>
      ) : (
        <List />
      )}
    </section>
  );
}

function List() {
  const { go } = useSite();
  const peek = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const vid = useRef<HTMLVideoElement>(null);

  const move = (e: React.PointerEvent) => {
    if (!peek.current) return;
    peek.current.style.left = e.clientX + "px";
    peek.current.style.top = e.clientY + "px";
  };
  const show = (p: Project | null) => {
    const pk = peek.current;
    if (!pk || !img.current || !vid.current) return;
    if (!p?.cover) {
      pk.classList.remove("on");
      vid.current.pause();
      return;
    }
    img.current.src = asset(p.cover.desktop);
    if (p.video && !prefersReduced()) {
      vid.current.src = asset(p.video);
      vid.current.style.display = "block";
      vid.current.play().catch(() => {});
    } else vid.current.style.display = "none";
    pk.classList.add("on");
  };

  return (
    <div className="list" onPointerMove={move} onPointerLeave={() => show(null)}>
      <div className="list__row list__head" aria-hidden="true">
        <span>Projeto</span>
        <span>Tipo</span>
        <span>Frentes</span>
        <span>Status</span>
      </div>
      {projects.map((p) => (
        <button key={p.slug} className="list__row" onClick={() => go(p.slug)} onPointerEnter={() => show(p)}>
          <span className="list__name">{p.name}</span>
          <span className="list__muted">{p.category}</span>
          <span className="list__muted">{p.services.join(", ") || "Em documentação"}</span>
          <span className={`status status--${p.status}`}>{statusLabel[p.status]}</span>
        </button>
      ))}
      <div className="peek" ref={peek} aria-hidden="true">
        <img ref={img} alt="" />
        <video ref={vid} muted loop playsInline />
      </div>
    </div>
  );
}
