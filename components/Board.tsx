"use client";
import { useEffect, useMemo, useRef } from "react";
import { prefersReduced } from "@/lib/motion";

/**
 * Quadro de módulos da SALTON: pílulas, pontos, listras e retículas numa grade 6×5.
 * Cada semente gera uma composição; trocar a semente faz os módulos se transformarem.
 */
const COLS = 6;
const ROWS = 5;
const PALETTE = ["#111113", "#2f3bff", "#ff5a1f", "#c9c7c1", "#ffffff", "stripe", "dots", "#2f3bff", "#111113"];

type Mod = { shape: "" | "v" | "h" | "x"; fill: string };

export function compose(seed: number): Mod[] {
  let s = seed * 9301 + 49297;
  const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const cells: Mod[] = Array.from({ length: COLS * ROWS }, () => ({ shape: "", fill: "" }));
  const taken = new Set<number>();
  for (let i = 0; i < cells.length; i++) {
    if (taken.has(i)) {
      cells[i] = { shape: "x", fill: cells[i].fill || "#c9c7c1" };
      continue;
    }
    const row = Math.floor(i / COLS), col = i % COLS;
    const k = r();
    let shape: Mod["shape"] = "";
    if (k < 0.3 && row < ROWS - 1 && !taken.has(i + COLS)) {
      shape = "v";
      taken.add(i + COLS);
    } else if (k < 0.48 && col < COLS - 1 && !taken.has(i + 1)) {
      shape = "h";
      taken.add(i + 1);
    } else if (k > 0.9) shape = "x";
    cells[i] = { shape, fill: PALETTE[Math.floor(r() * PALETTE.length)] };
  }
  return cells;
}

export default function Board({ seed, label }: { seed: number; label?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const mods = useMemo(() => compose(seed), [seed]);

  // os módulos se afastam do ponteiro
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced() || !window.matchMedia("(hover: hover)").matches) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>(".mod"));
    const move = (e: PointerEvent) => {
      items.forEach((m) => {
        if (m.classList.contains("x")) return;
        const b = m.getBoundingClientRect();
        const dx = e.clientX - (b.left + b.width / 2);
        const dy = e.clientY - (b.top + b.height / 2);
        const d = Math.hypot(dx, dy);
        const f = Math.max(0, 1 - d / 160);
        m.style.transform = `translate(${(-dx / (d || 1)) * f * 16}px, ${(-dy / (d || 1)) * f * 16}px) scale(${1 - f * 0.12})`;
      });
    };
    const leave = () => items.forEach((m) => (m.style.transform = ""));
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [mods]);

  return (
    <div className="board" ref={ref} role="img" aria-label={label ?? "Composição gráfica da SALTON"}>
      {mods.map((m, i) => {
        const pattern = m.fill === "stripe" || m.fill === "dots";
        return (
          <div className="cell" key={i}>
            <span className={`mod ${m.shape}${pattern ? " " + m.fill : ""}`} style={pattern ? undefined : { backgroundColor: m.fill }} />
          </div>
        );
      })}
    </div>
  );
}
