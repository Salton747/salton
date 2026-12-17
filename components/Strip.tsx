"use client";
import { useRef } from "react";
import { gsap, useGSAP, prefersReduced } from "@/lib/motion";
import { projects } from "@/content/projects";
import { asset } from "@/lib/env";
import { useSite } from "./Experience";

/** Todas as telas de celular lado a lado, em faixa horizontal sincronizada com a rolagem. */
export default function Strip() {
  const { go } = useSite();
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const shots = projects.flatMap((p) => p.gallery.filter((g) => g.device === "mobile").map((g) => ({ p, g })));

  useGSAP(
    () => {
      if (prefersReduced()) return;
      gsap.matchMedia().add("(min-width: 821px)", () => {
        const dist = () => Math.max(0, track.current!.scrollWidth - window.innerWidth);
        gsap.to(track.current, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: () => "+=" + dist() * 0.9, pin: true, scrub: 0.8, invalidateOnRefresh: true },
        });
      });
    },
    { scope: root }
  );

  return (
    <section className="strip dark" ref={root} aria-labelledby="strip-t">
      <div className="strip__in">
        <div className="strip__head">
          <h2 id="strip-t">No bolso</h2>
          <p className="small" style={{ maxWidth: "34ch", margin: 0 }}>
            {shots.length} telas de celular, de {new Set(shots.map((s) => s.p.slug)).size} projetos. Todo projeto é pensado para o celular desde o começo.
          </p>
        </div>
        <div className="strip__track" ref={track}>
          {shots.map(({ p, g }) => (
            <button className="phone" key={g.src} onClick={() => go(p.slug)} data-cursor="view" data-cursor-label="Ver projeto">
              <div className="phone__frame">
                <img src={asset(g.src)} alt={g.alt} loading="lazy" decoding="async" />
              </div>
              <span className="phone__cap">
                <b>{p.name}</b>
                <span>{p.category.split(" · ")[0]}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
