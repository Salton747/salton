// Torna os caminhos da exportação estática relativos, para hospedar a versão
// de página única em qualquer pasta (ou dentro de um visualizador de artefatos).
import { readdirSync, readFileSync, writeFileSync, statSync, rmSync, renameSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const out = "out";
rmSync(join(out, "projetos"), { recursive: true, force: true }); // modo hash: só a home
// Algumas hospedagens reservam nomes com "_": a pasta _next vira "assets".
if (existsSync(join(out, "_next"))) renameSync(join(out, "_next"), join(out, "assets"));
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
for (const f of walk(out)) {
  const ext = extname(f);
  if (![".html", ".js", ".css", ".txt"].includes(ext)) continue;
  let s = readFileSync(f, "utf8");
  const before = s;
  if (ext === ".css") s = s.replaceAll("url(/_next/static/media/", "url(../media/");
  else {
    s = s.replaceAll('"/_next/', '"./assets/').replaceAll("'/_next/", "'./assets/");
    s = s.replaceAll('\\"/_next/', '\\"./assets/');
    if (ext === ".html") {
      s = s.replace(/(href|src)="\/(?!\/)/g, '$1="./');
      if (!s.includes('name="claude:search"'))
        s = s.replace("</title>", '</title><meta name="claude:search" content="Portfólio do SALTON, estúdio digital independente de design, desenvolvimento web, sistemas e automação. A pessoa percorre projetos em grandes seções com mockups, abre estudos de caso e envia um briefing. Visual escuro e editorial, tipografia monumental e cena 3D.">');
    }
  }
  if (s !== before) writeFileSync(f, s);
}
console.log("relativized", out);
