"use client";
import { useSite } from "./Experience";
import Wordmark from "./Wordmark";
import { site } from "@/content/site";

export default function Footer() {
  const { go, view } = useSite();
  const top = () => (view ? go(view) : go(null, "topo"));
  return (
    <footer className="footer dark">
      <div className="footer__row">
        <span>
          © {site.year} SALTON — {site.tagline}
        </span>
        <nav aria-label="Rodapé">
          <button onClick={() => go(null, "trabalhos")}>Trabalhos</button>
          <button onClick={() => go(null, "servicos")}>Serviços</button>
          <button onClick={() => go(null, "estudio")}>Estúdio</button>
          <button onClick={() => go(null, "contato")}>Contato</button>
          {site.instagram && (
            <a href={site.instagram} target="_blank" rel="noopener">
              Instagram
            </a>
          )}
          <button onClick={top}>Voltar ao topo</button>
        </nav>
      </div>
      <Wordmark className="footer__word" />
    </footer>
  );
}
