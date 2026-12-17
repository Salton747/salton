"use client";
import { useEffect, useRef, useState } from "react";
import { gsap, prefersReduced } from "@/lib/motion";
import Wordmark from "./Wordmark";

/** Abertura: as letras sobem, o ponto salta num arco e pousa no lugar do O. */
export default function Intro({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      onDone();
    };
    if (prefersReduced()) {
      setGone(true);
      finish();
      return;
    }
    const el = root.current!;
    const m = mark.current!;
    const letters = m.querySelectorAll<HTMLElement>(".chi");
    const dotWrap = m.querySelector<HTMLElement>(".o")!;
    const dot = dotWrap.querySelector<HTMLElement>("i")!;

    let tl: gsap.core.Timeline | null = null;
    const build = () => {
      const mb = m.getBoundingClientRect();
      const db = dotWrap.getBoundingClientRect();
      const ex = db.left + db.width / 2 - mb.left;
      const ey = db.top + db.height / 2 - mb.top;
      const sx = -mb.left - db.width; // nasce fora da tela, à esquerda
      const sy = ey + mb.height * 0.2;
      const cx = (sx + ex) / 2;
      const cy = ey - Math.max(mb.height * 3.2, window.innerHeight * 0.55);
      const s = svg.current!;
      s.setAttribute("viewBox", `0 0 ${mb.width} ${mb.height}`);
      s.style.inset = "0";
      s.style.height = mb.height + "px";
      path.current!.setAttribute("d", `M${sx},${sy} Q${cx},${cy} ${ex},${ey}`);
      const len = path.current!.getTotalLength();
      gsap.set(path.current, { strokeDasharray: len, strokeDashoffset: len });

      const bez = (t: number) => ({
        x: (1 - t) ** 2 * sx + 2 * (1 - t) * t * cx + t * t * ex - ex,
        y: (1 - t) ** 2 * sy + 2 * (1 - t) * t * cy + t * t * ey - ey,
      });
      const st = { t: 0 };
      gsap.set(dot, { ...bez(0) });

      tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(letters, { yPercent: 115, duration: 1.1, stagger: 0.07 }, 0.15)
        .to(path.current, { strokeDashoffset: 0, duration: 1.05, ease: "power2.inOut" }, 0.35)
        .to(st, {
          t: 1,
          duration: 1.05,
          ease: "power2.inOut",
          onUpdate: () => gsap.set(dot, bez(st.t)),
        }, 0.35)
        .to(dot, { scaleY: 0.72, scaleX: 1.22, transformOrigin: "50% 100%", duration: 0.12, ease: "power2.out" }, 1.4)
        .to(dot, { scaleY: 1, scaleX: 1, duration: 0.7, ease: "elastic.out(1, 0.45)" }, 1.52)
        .to(path.current, { opacity: 0, duration: 0.5, ease: "power1.out" }, 1.6)
        .add(finish, 2.05)
        .to(m, { yPercent: -40, duration: 1.1, ease: "expo.inOut" }, 2.0)
        .to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 1.1, ease: "expo.inOut" }, 2.0)
        .add(() => setGone(true));
      tlRef.current = tl;
    };

    gsap.set(el, { clipPath: "inset(0% 0% 0% 0%)" });
    gsap.set(m, { autoAlpha: 0 });
    (document.fonts?.ready ?? Promise.resolve()).then(() => {
      gsap.set(m, { autoAlpha: 1 });
      build();
    });
    const safety = setTimeout(() => {
      if (!tlRef.current) {
        setGone(true);
        finish();
      }
    }, 4500);
    return () => {
      clearTimeout(safety);
      tl?.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (gone) return null;
  return (
    <div className="intro" ref={root} aria-hidden="true">
      <div className="intro__mark">
        <svg ref={svg} className="intro__arc" preserveAspectRatio="none">
          <path ref={path} />
        </svg>
        <div style={{ overflow: "visible" }}>
          <Wordmark ref={mark} className="intro__word" />
        </div>
      </div>
      <span className="intro__caption">Estúdio digital independente</span>
      <button className="intro__skip" tabIndex={-1} onClick={() => tlRef.current?.progress(1)}>
        Pular
      </button>
    </div>
  );
}
