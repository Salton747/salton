"use client";
import { useRef, useState } from "react";
import { gsap, useGSAP, revealText, prefersReduced } from "@/lib/motion";
import { site, services } from "@/content/site";

/** Contato comercial: monta o briefing e envia pelo canal configurado em content/site.ts. */
export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const [brief, setBrief] = useState("");
  const [status, setStatus] = useState("");

  useGSAP(
    () => {
      revealText(root.current!.querySelector(".contact__title"), { type: "chars", stagger: 0.02 });
      if (prefersReduced() || !window.matchMedia("(hover: hover)").matches) return;
      // botões magnéticos
      root.current!.querySelectorAll<HTMLElement>(".btn").forEach((b) => {
        const x = gsap.quickTo(b, "x", { duration: 0.5, ease: "power3" });
        const y = gsap.quickTo(b, "y", { duration: 0.5, ease: "power3" });
        b.addEventListener("pointermove", (e) => {
          const r = b.getBoundingClientRect();
          x((e.clientX - r.left - r.width / 2) * 0.25);
          y((e.clientY - r.top - r.height / 2) * 0.35);
        });
        b.addEventListener("pointerleave", () => {
          x(0);
          y(0);
        });
      });
    },
    { scope: root }
  );

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const nome = String(fd.get("nome") || "").trim();
    const empresa = String(fd.get("empresa") || "").trim();
    const tipos = fd.getAll("tipo").map(String);
    const msg = String(fd.get("mensagem") || "").trim();
    if (!nome || !msg) {
      setStatus("Preencha seu nome e conte um pouco sobre o projeto.");
      return;
    }
    const text = [
      `Olá, SALTON! Sou ${nome}${empresa ? ` (${empresa})` : ""}.`,
      tipos.length ? `Interesse: ${tipos.join(", ")}.` : "",
      "",
      msg,
    ]
      .filter((l, i) => l || i === 2)
      .join("\n");
    setBrief(text);
    if (site.whatsapp) {
      window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      setStatus("Abrimos o WhatsApp com a sua mensagem pronta. É só enviar.");
    } else if (site.email) {
      location.href = `mailto:${site.email}?subject=${encodeURIComponent("Novo projeto — " + nome)}&body=${encodeURIComponent(text)}`;
      setStatus(`Abrimos o seu e-mail com a mensagem pronta para ${site.email}.`);
    } else {
      setStatus("Seu briefing está pronto abaixo. Copie e envie pelo canal que preferir.");
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(brief);
      setStatus("Briefing copiado.");
    } catch {
      setStatus("Não foi possível copiar automaticamente — selecione o texto abaixo.");
    }
  };

  return (
    <section className="contact" id="contato" ref={root} aria-labelledby="contato-t">
      <h2 className="contact__title" id="contato-t">
        Conte o que você quer construir.
      </h2>
      <div className="contact__side">
        <p>Respondemos com as perguntas certas, um caminho e um prazo realista.</p>
        {site.email && (
          <p>
            E-mail: <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        )}
        {site.instagram && (
          <p>
            <a href={site.instagram} target="_blank" rel="noopener">Instagram</a>
          </p>
        )}
      </div>
      <form className="form" onSubmit={submit} noValidate>
        <div className="two">
          <div className="field-row">
            <label htmlFor="nome">Seu nome</label>
            <input id="nome" name="nome" autoComplete="name" placeholder="Como podemos te chamar" required />
          </div>
          <div className="field-row">
            <label htmlFor="empresa">Empresa ou marca</label>
            <input id="empresa" name="empresa" autoComplete="organization" placeholder="Opcional" />
          </div>
        </div>
        <fieldset className="field-row">
          <legend>O que você precisa</legend>
          <div className="pills">
            {services.map((s) => (
              <label key={s.id}>
                <input type="checkbox" name="tipo" value={s.name} id={`tipo-${s.id}`} />
                <span>{s.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="field-row">
          <label htmlFor="mensagem">Sobre o projeto</label>
          <textarea id="mensagem" name="mensagem" placeholder="Objetivo, prazo, referências, o que já existe…" required />
        </div>
        <div className="submit-row">
          <button className="btn" type="submit">
            <span>{site.whatsapp ? "Enviar pelo WhatsApp" : site.email ? "Enviar por e-mail" : "Montar briefing"}</span>
            
          </button>
          {brief && (
            <button className="btn btn--ghost" type="button" onClick={copy}>
              <span>Copiar briefing</span>
            </button>
          )}
        </div>
        <p className="status-msg" role="status" aria-live="polite">
          {status}
        </p>
        {brief && <pre className="brief">{brief}</pre>}
      </form>
    </section>
  );
}
