"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { useEffect, useState } from "react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  gsap.defaults({ ease: "expo.out", duration: 1.1 });
}

export { gsap, ScrollTrigger, SplitText, useGSAP };

export const prefersReduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useReducedMotion() {
  const [r, setR] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setR(m.matches);
    const on = () => setR(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return r;
}

export const BASE_THEME = { bg: "#111113", ink: "#ecebe7", accent: "#2f3bff" };

/** Muda a atmosfera da página (fundo, texto e acento). */
export function setAtmosphere(t: { bg: string; ink: string; accent: string } = BASE_THEME, duration = 0.9) {
  gsap.to(document.documentElement, {
    "--bg": t.bg,
    "--fg": t.ink,
    "--acc": t.accent,
    duration: prefersReduced() ? 0 : duration,
    ease: "power2.inOut",
    overwrite: "auto",
  });
}

/** Revela texto por caracteres (ou palavras) quando entra na tela. */
export function revealText(
  el: Element | null,
  opts: { type?: "chars" | "words" | "lines"; delay?: number; stagger?: number; scroll?: boolean; start?: string } = {}
) {
  if (!el) return;
  const type = opts.type ?? "chars";
  if (prefersReduced()) return;
  SplitText.create(el, {
    type: type === "chars" ? "words,chars" : type,
    mask: type,
    autoSplit: true,
    onSplit(self) {
      self.masks.forEach((m) => {
        const s = (m as HTMLElement).style;
        s.paddingTop = "0.2em";
        s.marginTop = "-0.2em";
        s.paddingBottom = "0.08em";
        s.marginBottom = "-0.08em";
      });
      const targets = type === "chars" ? self.chars : type === "words" ? self.words : self.lines;
      return gsap.from(targets, {
        yPercent: 110,
        duration: 1.2,
        stagger: opts.stagger ?? (type === "chars" ? 0.025 : 0.06),
        delay: opts.delay ?? 0,
        ease: "expo.out",
        scrollTrigger: opts.scroll === false ? undefined : { trigger: el, start: opts.start ?? "top 85%", once: true },
      });
    },
  });
}
