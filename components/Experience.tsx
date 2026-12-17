"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, setAtmosphere, BASE_THEME, prefersReduced } from "@/lib/motion";
import { ROUTING } from "@/lib/env";
import { getProject } from "@/content/projects";
import Intro from "./Intro";
import Nav from "./Nav";
import Cursor from "./Cursor";
import Curtain, { type CurtainHandle } from "./Curtain";
import Home from "./Home";
import CaseStudy from "./CaseStudy";

type Ctx = {
  view: string | null;
  introDone: boolean;
  go: (slug: string | null, opts?: string | { anchor?: string; from?: HTMLElement }) => void;
  scrollTo: (id: string) => void;
  lenis: () => Lenis | null;
};
const NavCtx = createContext<Ctx>(null as unknown as Ctx);
export const useSite = () => useContext(NavCtx);

const readLocation = (): { slug: string | null; anchor?: string } => {
  if (typeof window === "undefined") return { slug: null };
  if (ROUTING === "hash") {
    const h = decodeURIComponent(location.hash.slice(1));
    if (getProject(h)) return { slug: h };
    return { slug: null, anchor: h || undefined };
  }
  const m = location.pathname.match(/\/projetos\/([^/]+)/);
  return { slug: m && getProject(m[1]) ? m[1] : null };
};

export default function Experience({ initialSlug = null }: { initialSlug?: string | null }) {
  const [view, setView] = useState<string | null>(initialSlug);
  const [introDone, setIntroDone] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);
  const curtain = useRef<CurtainHandle>(null);
  const busy = useRef(false);
  const returnTo = useRef<string | null>(null);

  // Rota inicial (hash) e rolagem suave
  useEffect(() => {
    const loc = readLocation();
    if (loc.slug !== view) setView(loc.slug);
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";

    if (!prefersReduced()) {
      const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1, touchMultiplier: 1.2 });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      return () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
        lenisRef.current = null;
      };
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Trava a rolagem durante a abertura
  useEffect(() => {
    const l = lenisRef.current;
    if (!introDone) l?.stop();
    else {
      l?.start();
      const loc = readLocation();
      if (!loc.slug && loc.anchor) requestAnimationFrame(() => scrollTo(loc.anchor!));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [introDone]);

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const l = lenisRef.current;
    if (l) l.scrollTo(el, { duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) });
    else el.scrollIntoView({ behavior: prefersReduced() ? "auto" : "smooth" });
  }, []);

  const writeUrl = (slug: string | null) => {
    if (ROUTING === "hash") {
      const url = slug ? `#${slug}` : location.pathname + location.search;
      history.pushState({ slug }, "", url);
    } else {
      history.pushState({ slug }, "", slug ? `/projetos/${slug}/` : "/");
    }
  };

  const swap = useCallback((slug: string | null, anchor?: string) => {
    const from = view;
    setView(slug);
    const l = lenisRef.current;
    requestAnimationFrame(() => {
      if (l) l.scrollTo(0, { immediate: true, force: true });
      else window.scrollTo(0, 0);
      setAtmosphere(slug ? getProject(slug)!.theme : BASE_THEME, 0);
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        const target = anchor ?? (slug === null && from ? `p-${from}` : null);
        if (target) {
          const el = document.getElementById(target);
          if (el) {
            if (l) l.scrollTo(el, { immediate: true, force: true });
            else el.scrollIntoView();
            ScrollTrigger.update();
          }
        }
      });
    });
    document.title = slug ? `${getProject(slug)!.name} — SALTON` : "SALTON — Estúdio digital independente";
  }, [view]);

  /**
   * Transição de tela: a imagem clicada viaja até a tela do navegador na página do projeto,
   * enquanto o ambiente muda de cor por baixo.
   */
  const flip = (from: HTMLElement, slug: string, done: () => void) => {
    const src = from.getAttribute("data-flip-src") || (from as HTMLImageElement).currentSrc || from.querySelector("img")?.currentSrc || "";
    const r = from.getBoundingClientRect();
    const wrap = document.createElement("div");
    wrap.className = "flip";
    Object.assign(wrap.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px", borderRadius: "4px" });
    const clone = document.createElement("img");
    clone.src = src;
    wrap.appendChild(clone);
    const veil = document.createElement("div");
    veil.className = "flip-veil";
    veil.style.background = getProject(slug)?.theme.bg ?? "#111113";
    document.body.append(veil, wrap);
    const tl = gsap.timeline();
    tl.to(veil, { opacity: 1, duration: 0.55, ease: "power2.inOut" }, 0)
      .to(wrap, { scale: 0.96, duration: 0.55, ease: "power2.inOut" }, 0)
      .add(() => {
        swap(slug);
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            const t = document.querySelector<HTMLElement>("[data-flip-target]");
            const tr = t?.getBoundingClientRect() ?? { left: innerWidth * 0.45, top: innerHeight * 0.2, width: innerWidth * 0.5, height: innerWidth * 0.31 };
            if (t) t.style.visibility = "hidden";
            gsap
              .timeline({
                onComplete: () => {
                  if (t) t.style.visibility = "";
                  gsap.to(wrap, { opacity: 0, duration: 0.25, onComplete: () => wrap.remove() });
                  done();
                },
              })
              .to(wrap, { left: tr.left, top: tr.top, width: tr.width, height: tr.height, scale: 1, borderRadius: 0, duration: 1.05, ease: "expo.inOut" }, 0)
              .to(veil, { opacity: 0, duration: 0.7, ease: "power2.out", onComplete: () => veil.remove() }, 0.35);
          })
        );
      });
  };

  const go = useCallback(
    (slug: string | null, opts?: string | { anchor?: string; from?: HTMLElement }) => {
      const anchor = typeof opts === "string" ? opts : opts?.anchor;
      const from = typeof opts === "object" ? opts.from : undefined;
      if (busy.current) return;
      if (slug === view) {
        if (anchor) scrollTo(anchor);
        else if (slug) {
          const l = lenisRef.current;
          l ? l.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" });
        }
        return;
      }
      returnTo.current = view;
      writeUrl(slug);
      if (prefersReduced() || !curtain.current) {
        swap(slug, anchor);
        return;
      }
      busy.current = true;
      lenisRef.current?.stop();
      const release = () => {
        busy.current = false;
        lenisRef.current?.start();
      };
      if (slug && from && from.getBoundingClientRect().width > 0) {
        flip(from, slug, release);
        return;
      }
      const p = slug ? getProject(slug) : null;
      curtain.current.play(
        { title: p ? p.name : "SALTON", meta: p ? p.category : "Todos os trabalhos" },
        () => swap(slug, anchor),
        release
      );
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [view, swap, scrollTo]
  );

  // Voltar/avançar do navegador
  useEffect(() => {
    const on = () => {
      const loc = readLocation();
      if (loc.slug !== view) swap(loc.slug);
    };
    window.addEventListener("popstate", on);
    return () => window.removeEventListener("popstate", on);
  }, [view, swap]);

  return (
    <NavCtx.Provider value={{ view, introDone, go, scrollTo, lenis: () => lenisRef.current }}>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Intro onDone={() => setIntroDone(true)} />
      <Nav />
      <main id="conteudo">
        {view ? <CaseStudy key={view} slug={view} /> : <Home />}
      </main>
      <Curtain ref={curtain} />
      <Cursor />
      <div className="grain" aria-hidden="true" />
    </NavCtx.Provider>
  );
}
