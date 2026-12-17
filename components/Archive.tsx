"use client";
import { projects, statusLabel } from "@/content/projects";
import { useSite } from "./Experience";
import Board from "./Board";

const archived = projects.filter((p) => !p.cover && !p.illustration);

/** Arquivo: projetos com estudo de caso em preparação, em lista organizada. */
export default function Archive() {
  const { go } = useSite();
  if (!archived.length) return null;
  return (
    <section className="archive light" id="arquivo" aria-labelledby="arquivo-t">
      <div className="archive__head">
        <h2 id="arquivo-t">Arquivo</h2>
        <p>Projetos da Corretora e Assessoria França com estudo de caso em preparação. As imagens entram aqui assim que forem liberadas.</p>
      </div>
      <div className="archive__list">
        {archived.map((p, i) => (
          <button key={p.slug} className="arow" onClick={() => go(p.slug)}>
            <span className="arow__thumb" aria-hidden="true">
              <Board seed={p.slug.length * 13 + i} />
            </span>
            <span className="arow__name">{p.name}</span>
            <span className="arow__cat">{p.category.replace("Projeto · ", "")}</span>
            <span className={`status status--${p.status}`}>{statusLabel[p.status]}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
