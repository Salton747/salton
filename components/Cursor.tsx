"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/motion";

/** Cursor auxiliar (o cursor do sistema continua visível). Só em ponteiros finos. */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = ref.current!;
    const x = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3" });
    const move = (e: PointerEvent) => {
      x(e.clientX);
      y(e.clientY);
      const t = (e.target as HTMLElement)?.closest?.("[data-cursor], a, button, label, input, textarea");
      const mode = t?.getAttribute("data-cursor");
      el.classList.toggle("is-view", mode === "view");
      el.classList.toggle("is-link", !!t && mode !== "view");
      if (mode === "view" && label.current) label.current.textContent = t!.getAttribute("data-cursor-label") || "Ver";
    };
    const reset = () => el.classList.remove("is-view", "is-link");
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("wheel", reset, { passive: true });
    window.addEventListener("click", reset);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("wheel", reset);
      window.removeEventListener("click", reset);
    };
  }, []);

  return (
    <div className="cursor" ref={ref} aria-hidden="true">
      <div className="cursor__ring">
        <span className="cursor__label" ref={label}>Ver</span>
      </div>
    </div>
  );
}
