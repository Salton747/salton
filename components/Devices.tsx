"use client";
import { forwardRef, useEffect, type RefObject } from "react";
import { asset } from "@/lib/env";
import { prefersReduced } from "@/lib/motion";

/** Janela de navegador realista com captura e, opcionalmente, vídeo do site em funcionamento. */
export const Browser = forwardRef<HTMLDivElement, { src: string; video?: string; url?: string; live?: boolean; flipTarget?: boolean; alt?: string; eager?: boolean }>(
  function Browser({ src, video, url, live, flipTarget, alt = "", eager }, ref) {
    return (
      <div className="browser" ref={ref}>
        <div className="browser__bar" aria-hidden="true">
          <i />
          <i />
          <i />
          {url && <span className="browser__url">{url}</span>}
        </div>
        <div className={`browser__view${live ? " live" : ""}`} {...(flipTarget ? { "data-flip-target": "" } : {})}>
          <img src={asset(src)} alt={alt} data-flip-src={asset(src)} loading={eager ? "eager" : "lazy"} decoding="async" />
          {video && <video src={asset(video)} muted loop playsInline preload="none" autoPlay={live && !prefersReduced()} aria-hidden="true" />}
        </div>
      </div>
    );
  }
);

export function PhoneM({ src, alt = "" }: { src: string; alt?: string }) {
  return (
    <div className="phone-m">
      <div className="phone-m__view">
        <img src={asset(src)} alt={alt} loading="lazy" decoding="async" />
      </div>
    </div>
  );
}

/**
 * Toca o vídeo de um bloco: ao passar o mouse (computador) ou quando visível (toque).
 * `always` = toca sempre que estiver visível.
 */
export function usePlayOn(ref: RefObject<HTMLElement | null>, always = false) {
  useEffect(() => {
    const el = ref.current;
    const v = el?.querySelector("video");
    if (!el || !v || prefersReduced()) return;
    const play = () => {
      if (!v.getAttribute("src")?.length) return;
      v.play().then(() => el.classList.add("playing")).catch(() => {});
    };
    const stop = () => {
      el.classList.remove("playing");
      v.pause();
    };
    const hover = window.matchMedia("(hover: hover)").matches && !always;
    if (hover) {
      el.addEventListener("pointerenter", play);
      el.addEventListener("pointerleave", stop);
      return () => {
        el.removeEventListener("pointerenter", play);
        el.removeEventListener("pointerleave", stop);
      };
    }
    const io = new IntersectionObserver(([e]) => (e.intersectionRatio > 0.45 ? play() : stop()), { threshold: [0, 0.45, 1] });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, always]);
}

/** Inclina um palco 3D conforme o ponteiro. */
export function useTilt(ref: RefObject<HTMLElement | null>, target: string, base: { x: number; y: number }, amount = 8) {
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced() || !window.matchMedia("(hover: hover)").matches) return;
    const t = el.querySelector<HTMLElement>(target);
    if (!t) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      t.style.transform = `rotateY(${base.y + x * amount}deg) rotateX(${base.x - y * amount * 0.7}deg)`;
    };
    const leave = () => (t.style.transform = "");
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [ref, target, base.x, base.y, amount]);
}
