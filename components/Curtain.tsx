"use client";
import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import { gsap } from "@/lib/motion";

export type CurtainHandle = {
  play: (info: { title: string; meta: string }, onCovered: () => void, onDone: () => void) => void;
};

/** Transição entre páginas: a cortina sobe com o nome do destino e se abre para cima. */
const Curtain = forwardRef<CurtainHandle>(function Curtain(_, ref) {
  const el = useRef<HTMLDivElement>(null);
  const name = useRef<HTMLDivElement>(null);
  const [info, setInfo] = useState({ title: "", meta: "" });

  useImperativeHandle(ref, () => ({
    play(next, onCovered, onDone) {
      setInfo(next);
      requestAnimationFrame(() => {
        const chars = name.current?.querySelectorAll("span") ?? [];
        gsap
          .timeline({ onComplete: onDone })
          .set(el.current, { visibility: "visible", clipPath: "inset(100% 0% 0% 0%)" })
          .set(chars, { yPercent: 110 })
          .to(el.current, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.75, ease: "expo.inOut" })
          .to(chars, { yPercent: 0, duration: 0.8, stagger: 0.025, ease: "expo.out" }, "-=0.25")
          .add(onCovered)
          .to(chars, { yPercent: -110, duration: 0.6, stagger: 0.015, ease: "expo.in" }, "+=0.15")
          .to(el.current, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.85, ease: "expo.inOut" }, "-=0.3")
          .set(el.current, { visibility: "hidden" });
      });
    },
  }));

  return (
    <div className="curtain" ref={el} aria-hidden="true">
      <div className="curtain__name" ref={name}>
        {Array.from(info.title).map((c, i) => (
          <span key={i}>{c === " " ? "\u00a0" : c}</span>
        ))}
      </div>
      <div className="curtain__meta">
        <span>{info.meta}</span>
        <span>SALTON</span>
      </div>
    </div>
  );
});
export default Curtain;
