"use client";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, prefersReduced } from "@/lib/motion";
import { getProject, statusLabel, type Project } from "@/content/projects";
import { asset } from "@/lib/env";
import { useSite } from "./Experience";
import { Browser, PhoneM, usePlayOn, useTilt } from "./Devices";
import { MapArt } from "./MapArt";

const host = (p: Project) => p.name.toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "") + ".salton";
const firstMobile = (p: Project) => p.gallery.find((g) => g.device === "mobile")?.src;

function useOpen(slug: string) {
  const { go } = useSite();
  return (e: React.MouseEvent<HTMLElement>) => {
    const root = e.currentTarget.closest("[data-present]") as HTMLElement | null;
    const from = root?.querySelector<HTMLElement>("[data-flip-src]") ?? undefined;
    go(slug, { from });
  };
}

function Caption({ p }: { p: Project }) {
  return (
    <div className="cap">
      <span className="cap__name">{p.name}</span>
      <span className={`status status--${p.status}`}>{statusLabel[p.status]}</span>
      <span className="cap__cat">{p.category}</span>
    </div>
  );
}

/** Cinema: o site rodando em tela larga, de ponta a ponta. */
export function Cinema({ slug }: { slug: string }) {
  const p = getProject(slug)!;
  const ref = useRef<HTMLElement>(null);
  const open = useOpen(slug);
  usePlayOn(ref, true);
  return (
    <figure className="p-cinema open" ref={ref} data-present onClick={open} data-cursor="view" data-cursor-label="Abrir projeto" style={{ margin: 0 }}>
      <img src={asset(p.cover!.desktop)} data-flip-src={asset(p.cover!.desktop)} alt={`${p.name}, ${p.category}`} loading="lazy" />
      {p.video && <video src={asset(p.video)} muted loop playsInline preload="none" aria-hidden="true" poster={asset(p.cover!.desktop)} />}
      <figcaption className="p-cinema__in">
        <h3>{p.name}</h3>
        <span className="p-cinema__meta">
          <span>{p.category}</span>
          <span>{p.summary}</span>
          <span className={`status status--${p.status}`}>{p.statusDetail}</span>
        </span>
      </figcaption>
    </figure>
  );
}

/** Revista: página dupla, texto à esquerda e imagem à direita. */
export function Spread({ slug }: { slug: string }) {
  const p = getProject(slug)!;
  const open = useOpen(slug);
  const m = firstMobile(p) ?? p.cover!.desktop;
  return (
    <article className="p-spread" data-present>
      <div className="spread open" onClick={open} data-cursor="view" data-cursor-label="Abrir projeto">
        <div className="spread__left">
          <b>{p.name}</b>
          <p>{p.summary}</p>
          <span>{p.category}</span>
        </div>
        <div className="spread__right">
          <img src={asset(m)} data-flip-src={asset(p.cover!.desktop)} alt={`${p.name}, abertura do site no celular`} loading="lazy" />
        </div>
      </div>
      <Caption p={p} />
    </article>
  );
}

/** Gráfico: sistema interno sem capturas públicas, apresentado por ilustração. */
export function Graphic({ slug }: { slug: string }) {
  const p = getProject(slug)!;
  const open = useOpen(slug);
  return (
    <article className="p-graphic" data-present>
      <div className="graphic open" onClick={open} data-cursor="view" data-cursor-label="Abrir projeto">
        <MapArt />
        <div className="graphic__note">
          <span>Ilustração</span>
          <span>Ferramenta interna</span>
        </div>
      </div>
      <Caption p={p} />
    </article>
  );
}

/** Tela flutuante em perspectiva, que acompanha o ponteiro. */
export function Float({ slug }: { slug: string }) {
  const p = getProject(slug)!;
  const ref = useRef<HTMLElement>(null);
  const open = useOpen(slug);
  usePlayOn(ref);
  useTilt(ref, ".browser", { x: 7, y: -16 }, 12);
  const m = firstMobile(p);
  return (
    <article className="p-float open dark" ref={ref} data-present onClick={open} data-cursor="view" data-cursor-label="Abrir projeto">
      <div className="p-float__text">
        <h3>{p.name}</h3>
        <div style={{ display: "grid", gap: 10 }}>
          <p>{p.summary}</p>
          <span className={`status status--${p.status}`}>{p.statusDetail}</span>
        </div>
      </div>
      <div className="p-float__stage">
        <Browser src={p.cover!.desktop} video={p.video} url={host(p)} alt={`${p.name} no computador`} />
        {m && <PhoneM src={m} alt={`${p.name} no celular`} />}
      </div>
    </article>
  );
}

/** Demonstração: abas que trocam as telas reais do sistema. */
export function Tabs({ slug, inPage }: { slug: string; inPage?: boolean }) {
  const p = getProject(slug)!;
  const open = useOpen(slug);
  const ref = useRef<HTMLElement>(null);
  const desk = p.gallery.filter((g) => g.device === "desktop" && g.caption && !/entrada/i.test(g.caption));
  const mob = p.gallery.filter((g) => g.device === "mobile");
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || prefersReduced()) return;
    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(ref.current!);
    const t = setInterval(() => visible && setI((n) => (n + 1) % desk.length), 3400);
    return () => {
      clearInterval(t);
      io.disconnect();
    };
  }, [auto, desk.length]);

  useGSAP(
    () => {
      if (prefersReduced() || !auto) return;
      gsap.fromTo(`.tabs button:nth-child(${i + 1}) i`, { width: "0%" }, { width: "100%", duration: 3.4, ease: "none" });
    },
    { scope: ref, dependencies: [i, auto] }
  );

  return (
    <article className="p-tabs" ref={ref} data-present>
      <div className="p-tabs__text">
        {!inPage && <h3>{p.name}</h3>}
        {!inPage && <p>{p.summary}</p>}
        {!inPage && <span className={`status status--${p.status}`}>{p.statusDetail}</span>}
        <div className="tabs" role="tablist" aria-label={`Telas do ${p.name}`}>
          {desk.map((g, n) => (
            <button
              key={g.src}
              role="tab"
              aria-selected={n === i}
              onClick={() => {
                setAuto(false);
                setI(n);
              }}
            >
              {g.caption}
              <i />
            </button>
          ))}
        </div>
        {!inPage && (
          <button className="btn btn--ghost" style={{ width: "fit-content", marginTop: 8 }} onClick={open}>
            Ver projeto completo
          </button>
        )}
      </div>
      <div className="p-tabs__stage" onClick={inPage ? undefined : open} data-cursor={inPage ? undefined : "view"} data-cursor-label="Abrir projeto">
        <div className="browser">
          <div className="browser__bar" aria-hidden="true">
            <i />
            <i />
            <i />
            <span className="browser__url">{host(p)}</span>
          </div>
          <div className="browser__view swap" style={{ background: "#f3f5fb" }}>
            {desk.map((g, n) => (
              <img key={g.src} src={asset(g.src)} alt={g.alt} className={n === i ? "on" : ""} {...(n === 0 ? { "data-flip-src": asset(g.src) } : {})} loading="lazy" />
            ))}
          </div>
        </div>
        {mob.length > 0 && (
          <div className="phone-m">
            <div className="phone-m__view swap">
              {mob.map((g, n) => (
                <img key={g.src} src={asset(g.src)} alt={g.alt} className={n === Math.min(i, mob.length - 1) ? "on" : ""} loading="lazy" />
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

/** Isométrico: camadas da interface empilhadas no espaço. */
export function Iso({ slug }: { slug: string }) {
  const p = getProject(slug)!;
  const open = useOpen(slug);
  const d = p.gallery.filter((g) => g.device === "desktop");
  const m = firstMobile(p);
  return (
    <article className="p-iso" data-present>
      <div className="iso open" onClick={open} data-cursor="view" data-cursor-label="Abrir projeto">
        <div className="iso__stack">
          <div className="iso__layer">
            <img src={asset((d[1] ?? d[0]).src)} alt="" loading="lazy" />
          </div>
          <div className="iso__layer">
            <img src={asset(p.cover!.desktop)} data-flip-src={asset(p.cover!.desktop)} alt={`${p.name}, tela de cotação`} loading="lazy" />
          </div>
          {m && (
            <div className="iso__layer">
              <img src={asset(m)} alt="" loading="lazy" />
            </div>
          )}
        </div>
      </div>
      <Caption p={p} />
    </article>
  );
}

/** Dispositivo: computador com o sistema rodando e o celular à frente. */
export function Device({ slug }: { slug: string }) {
  const p = getProject(slug)!;
  const ref = useRef<HTMLDivElement>(null);
  const open = useOpen(slug);
  usePlayOn(ref);
  const m = firstMobile(p);
  return (
    <article className="p-device" data-present>
      <div className="device open" ref={ref} onClick={open} data-cursor="view" data-cursor-label="Abrir projeto">
        <Browser src={p.cover!.desktop} video={p.video} url={host(p)} alt={`${p.name} no computador`} />
        {m && <PhoneM src={m} alt={`${p.name} no celular`} />}
      </div>
      <Caption p={p} />
    </article>
  );
}
