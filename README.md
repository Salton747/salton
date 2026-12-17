# SALTON — portfólio do estúdio

Next.js 15 · TypeScript · GSAP + ScrollTrigger + SplitText · Lenis · Three.js · Framer Motion (disponível para microinterações futuras).

## Rodar

```bash
npm install
npm run dev            # http://localhost:3000
npm run build          # exportação estática em /out, com rotas /projetos/<slug>/
npm run build:artifact # versão de página única (rotas #slug, caminhos relativos)
```

Defina `NEXT_PUBLIC_SITE_URL` (ex.: `https://seudominio.com`) antes do build de produção para que as imagens de compartilhamento social usem o endereço certo.

## Onde mexer

| O quê | Arquivo |
| --- | --- |
| Projetos do portfólio (textos, status, cores, imagens) | `content/projects.ts` |
| Imagens dos projetos | `public/work/<slug>/*.webp` |
| Serviços, nome, canais de contato | `content/site.ts` |
| Cores, tipografia e layout | `app/globals.css` |
| Abertura, cena 3D, transições | `components/Intro.tsx`, `components/HeroScene.tsx`, `components/Curtain.tsx` |

### Adicionar um projeto

1. Copie um objeto em `content/projects.ts` e troque `slug`, textos e `theme` (a atmosfera de cor da seção).
2. Coloque as capturas em `public/work/<slug>/` (desktop 1600 px de largura, 16:10; celular 640 px).
3. Use `status` com honestidade: `conceito`, `real`, `interno`, `desenvolvimento` ou `documentacao`.

Seção, índice, estudo de caso, rota estática e navegação são gerados automaticamente.

### Contato

Preencha `whatsapp` e/ou `email` em `content/site.ts`. Sem eles, o formulário monta o briefing e oferece “Copiar”.

## Acessibilidade e desempenho

- `prefers-reduced-motion`: sem abertura, sem rolagem suave, sem cenas fixadas; tudo visível de imediato.
- Cena 3D pausa fora da tela, limita a densidade de pixels e some sem WebGL.
- Navegação por teclado, link “Pular para o conteúdo”, `aria-live` no formulário, textos alternativos nas capturas.

## V4

- Abertura: marca monumental SALTON restaurada da V2 (letras reagem ao ponteiro via `gsap.quickTo` na variável `--w` + `font-variation-settings`), entrada do ponto laranja com elastic e cena 3D atrás da marca: os projetos reais ficam sobre a trajetória do salto, que termina no ponto do logotipo (`components/Scene.tsx`).
- Trabalhos: modos Galeria e Lista; cada projeto com sua forma de apresentação (`project.present`), vídeos reais, demonstração por abas, mockups.
- Restaurados da V2: faixa horizontal "No bolso" e Arquivo organizado.
- Inventário de funcionalidades usado como regra contra regressões: `INVENTARIO-V4.md`.

## Publicação

O site é publicado automaticamente no GitHub Pages a cada push na branch `main`
(`.github/workflows/pages.yml`). Endereço: https://salton747.github.io/salton/
Projetos abrem por âncora, por exemplo https://salton747.github.io/salton/#nexa
