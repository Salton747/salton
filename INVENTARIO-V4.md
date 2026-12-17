# Inventário de funcionalidades — base para a V4 (regra contra regressões)

## V2 (identidade aprovada — base de comportamento)
- Abertura (Intro): letras SALT N sobem com máscara; o ponto laranja salta num arco (curva Bézier desenhada em SVG), pousa com achatamento elástico e vira o O; painel sobe revelando o site; botão Pular; fallback de 4,5 s; desligada com movimento reduzido.
- Masthead: logotipo monumental SALTON (Wordmark) em largura total; cada letra reage ao ponteiro (pointermove/pointerleave, gsap.quickTo na variável --w, font-variation-settings 'wdth' e 'wght' no CSS); entrada das letras + ponto com elastic; linha com frase, serviços e contagem.
- Galeria editorial: linhas de largura total alternadas com duplas assimétricas (spans 7/5, deslocamento vertical); direção de arte por projeto (foto sangrada, campo de cor com tela sangrando, leque de celulares); vídeo do site ao passar o mouse (desktop) ou quando visível (toque) com selo "Site em funcionamento"; revelação por clip-path e parallax.
- Faixa horizontal "No bolso": todas as telas de celular em trilho fixado sincronizado com a rolagem (carrossel nativo no celular).
- Arquivo: lista compacta de projetos sem imagens públicas, com miniatura de mapa.
- Serviços com projetos relacionados clicáveis; Estúdio com princípios e arco do processo desenhado na rolagem.
- Contato: formulário que monta o briefing, copiar, canais configuráveis em content/site.ts.
- Rodapé com marca vazada e ponto laranja.
- Transição FLIP do card para a página; cortina com nome do destino nas demais navegações; voltar do navegador retorna à seção do projeto.
- Páginas de projeto: abertura, conceito + ficha, vídeo em janela de navegador, sequência de telas (larga + dupla), faixa de celulares, textos, próximo projeto.
- Cursor auxiliar com rótulo, menu mobile, Lenis, movimento reduzido, rotas por hash (artefato) ou caminho (/projetos/slug).

## V3 (experimentos aproveitáveis)
- Cena 3D (Three.js): dispositivos com capturas reais, iluminação PBR, câmera que chega voando e se move com a rolagem e o mouse; dispositivos clicáveis com rótulo no cursor.
- Sistema de cor: tinta, gesso, pedra, ultramar e sinal; alternância de ambientes claro/escuro; painel claro sobe sobre a cena escura.
- Apresentações variadas: cinema (HelitCar), revista (ATELIÊ 77), gráfico (França Maps), tela flutuante com inclinação (NEXA), demonstração por abas com troca automática (França 360), isométrico (Cotador), dispositivo (ZapConnect).
- Modos Galeria e Lista; lista com prévia em vídeo seguindo o cursor.
- Serviços com quadro de módulos (pílulas, pontos, listras) que se recompõe e reage ao ponteiro.
- Páginas de projeto com cores próprias, navegador + celular com inclinação, transição que leva a imagem até a tela do navegador, demonstração por abas.

## Decisões da V4
- Restaurar: Masthead V2 (marca monumental interativa), entrada do ponto, faixa No bolso, Arquivo organizado.
- Integrar: cena 3D atrás da marca, com os projetos dispostos na trajetória do salto que termina no ponto do logotipo (sem esfera duplicada).
- Manter da V3: apresentações variadas, Galeria/Lista, serviços com módulos, páginas com cores próprias e transição até a tela.
- Corrigir: enquadramentos cortados, sobreposições na rolagem, legibilidade da cena atrás do texto.
