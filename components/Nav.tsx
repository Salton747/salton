"use client";
import { useEffect, useState } from "react";
import { useSite } from "./Experience";
import { Logo } from "./Wordmark";
import { site } from "@/content/site";

const links = [
  { id: "trabalhos", label: "Trabalhos" },
  { id: "servicos", label: "Serviços" },
  { id: "estudio", label: "Estúdio" },
];

export default function Nav() {
  const { go, view } = useSite();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  const to = (id?: string) => {
    setOpen(false);
    if (!id) {
      if (view) go(null);
      else go(null, "topo");
      return;
    }
    go(null, id);
  };

  return (
    <>
      <header className="nav">
        <button onClick={() => to()} aria-label="SALTON — início">
          <Logo />
        </button>
        <nav className="nav__links" aria-label="Principal">
          {links.map((l) => (
            <button key={l.id} className="u" onClick={() => to(l.id)}>
              {l.label}
            </button>
          ))}
          <button className="nav__cta" onClick={() => to("contato")}>
            Iniciar projeto
          </button>
        </nav>
        <button className="nav__menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
          {open ? "Fechar" : "Menu"}
        </button>
      </header>
      <div id="menu" className={`menu${open ? " open" : ""}`} aria-hidden={!open}>
        {links.map((l) => (
          <button key={l.id} onClick={() => to(l.id)} tabIndex={open ? 0 : -1}>
            {l.label}
          </button>
        ))}
        <button onClick={() => to("contato")} tabIndex={open ? 0 : -1} >
          Contato
        </button>
        <p>{site.tagline}. Design, web, sistemas e automação.</p>
      </div>
    </>
  );
}
