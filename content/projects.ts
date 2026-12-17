/**
 * Portfólio da SALTON.
 *
 * Para incluir um novo projeto: adicione um objeto ao array `projects`
 * e coloque as imagens em `public/work/<slug>/`. Nada mais precisa mudar —
 * seções, índice, estudos de caso, rotas e navegação são gerados a partir daqui.
 *
 * Regras editoriais: nada de clientes, resultados, depoimentos, prêmios,
 * funcionalidades ou links inventados. Use `status` para separar conceito
 * de sistema real e `privacy` para explicar dados anonimizados.
 */

export type Status = "conceito" | "real" | "interno" | "desenvolvimento" | "documentacao";

export const statusLabel: Record<Status, string> = {
  conceito: "Conceito",
  real: "Projeto real",
  interno: "Sistema interno",
  desenvolvimento: "Em desenvolvimento",
  documentacao: "Em documentação",
};

export const statusHint: Record<Status, string> = {
  conceito: "Demonstração autoral, sem vínculo comercial com a marca apresentada.",
  real: "Marca e projeto reais.",
  interno: "Ferramenta de uso interno. Dados sensíveis não são exibidos.",
  desenvolvimento: "Em construção. O que aparece aqui é a etapa atual.",
  documentacao: "Estudo de caso e imagens em preparação.",
};

export type Shot = { src: string; alt: string; caption?: string; device: "desktop" | "mobile" };

export type Project = {
  slug: string;
  name: string;
  category: string;
  services: string[];
  status: Status;
  statusDetail: string;
  summary: string;
  theme: { bg: string; ink: string; accent: string };
  cover?: { desktop: string; mobile?: string };
  /** Ilustração no lugar de capturas (sistemas internos sem imagens públicas). */
  illustration?: "map";
  /** Vídeo curto do site em funcionamento (rolagem real), mp4. */
  video?: string;
  /** Enquadramento da imagem principal (object-position). */
  pos?: string;
  /** Direção de arte do card na galeria. */
  art?: { kind: "photo" | "field" | "fan"; field?: string; field2?: string };
  /** Forma de apresentação na galeria da home. */
  present?: "cinema" | "spread" | "float" | "tabs" | "iso" | "device" | "graphic";
  /** Demonstração na página do projeto. */
  demo?: "video" | "tabs";
  gallery: Shot[];
  concept: string;
  interfaceText: string;
  development: string;
  features: string[];
  stack: string[];
  privacy?: string;
};

const w = (slug: string, file: string) => `work/${slug}/${file}.webp`;

export const projects: Project[] = [
  {
    slug: "atelie-77",
    name: "ATELIÊ 77",
    video: "work/atelie-77/scroll.mp4",
    pos: "0% 72%",
    art: { kind: "photo" },
    present: "spread",
    demo: "video",
    category: "Site · Barbearia premium",
    services: ["Desenvolvimento web", "Design digital", "Identidade visual"],
    status: "conceito",
    statusDetail: "Conceito comercial · marca fictícia",
    summary: "Um barber club que se apresenta como revista: serifas altas, couro, madeira e hora marcada.",
    theme: { bg: "#17120D", ink: "#EEE4D3", accent: "#C0904F" },
    cover: { desktop: w("atelie-77", "hero"), mobile: w("atelie-77", "m-hero") },
    gallery: [
      { src: w("atelie-77", "hero"), alt: "Abertura do site ATELIÊ 77 com o título Seu estilo. Nossa assinatura.", caption: "Abertura editorial", device: "desktop" },
      { src: w("atelie-77", "manifesto"), alt: "Seção A arte de se cuidar do site ATELIÊ 77", caption: "A arte de se cuidar", device: "desktop" },
      { src: w("atelie-77", "servicos"), alt: "Seção de serviços com tempos estimados", caption: "Serviços sob medida", device: "desktop" },
      { src: w("atelie-77", "profissionais"), alt: "Seção de profissionais demonstrativos", caption: "Perfis demonstrativos", device: "desktop" },
      { src: w("atelie-77", "m-hero"), alt: "Versão mobile da abertura do ATELIÊ 77", device: "mobile" },
      { src: w("atelie-77", "m-2"), alt: "Versão mobile da seção sobre a barbearia", device: "mobile" },
    ],
    concept:
      "O ATELIÊ 77 | Barber Club é uma barbearia premium fictícia, criada como demonstração para apresentar a donos de barbearias. A identidade foi pensada para ser substituída pela marca de cada cliente sem perder a direção de arte.",
    interfaceText:
      "Serifa de alto contraste com itálicos, fundo café profundo e detalhes em latão. A navegação segue o ritmo de uma visita: conhecer a casa, escolher o serviço, escolher com quem e reservar.",
    development:
      "Página única, responsiva, com animações de entrada e um fluxo de agendamento simulado em seis passos. Os perfis e preços aparecem marcados como demonstrativos.",
    features: [
      "Agendamento simulado em seis passos: serviço, profissional, dia, horário, dados e confirmação",
      "Catálogo de serviços filtrável, com tempos estimados",
      "Perfis de profissionais demonstrativos",
      "Clube de membros, perguntas frequentes e localização",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    privacy: "Nomes, preços e perfis exibidos são demonstrativos.",
  },
  {
    slug: "nexa",
    name: "NEXA",
    video: "work/nexa/scroll.mp4",
    pos: "32% 50%",
    art: { kind: "photo" },
    present: "float",
    demo: "video",
    category: "Site institucional · Tecnologia",
    services: ["Desenvolvimento web", "Design digital", "Automação com IA"],
    status: "real",
    statusDetail: "Marca real · site em evolução",
    summary: "Sistemas, IA e automação apresentados com profundidade: azul noturno, violeta e uma conexão em 3D.",
    theme: { bg: "#070A1F", ink: "#F3F5FF", accent: "#7A4DFF" },
    cover: { desktop: w("nexa", "hero"), mobile: w("nexa", "m-hero") },
    gallery: [
      { src: w("nexa", "hero"), alt: "Abertura do site da NEXA com objeto 3D", caption: "Abertura com elemento 3D", device: "desktop" },
            { src: w("nexa", "voz"), alt: "Seção Na voz da NEXA com fósforos fotorrealistas", caption: "Na voz da NEXA", device: "desktop" },
      { src: w("nexa", "solucoes"), alt: "Seção Cinco frentes. Uma conexão.", caption: "Cinco frentes", device: "desktop" },
      { src: w("nexa", "operacao"), alt: "Seção Visão operacional, em um só lugar", caption: "Visão operacional", device: "desktop" },
      { src: w("nexa", "painel"), alt: "Painel ilustrativo com gráfico e conexões", caption: "Painel ilustrativo", device: "desktop" },
      { src: w("nexa", "m-hero"), alt: "Versão mobile da abertura da NEXA", device: "mobile" },
      { src: w("nexa", "m-2"), alt: "Versão mobile da seção Na voz da NEXA", device: "mobile" },
    ],
    concept:
      "A NEXA trabalha com sistemas, inteligência artificial, integrações e automação. O site traduz a assinatura “Tecnologia que conecta.” em uma narrativa de operação: do primeiro atendimento ao fluxo organizado.",
    interfaceText:
      "Preto azulado, azul elétrico e violeta, títulos grandes com o final em cor e um objeto 3D na abertura. Hover iluminado em todos os elementos interativos e uma demonstração de automação que avança etapa por etapa.",
    development:
      "Página bilíngue (português e inglês) com cena 3D em Three.js, animações respeitando a preferência de movimento reduzido e dados de demonstração identificados como ilustrativos.",
    features: [
      "Demonstração interativa de uma conversa virando fluxo",
      "Cinco frentes de solução em navegação por abas",
      "Painel operacional ilustrativo",
      "Versões em português e inglês",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Three.js"],
    privacy: "Números e painéis do site são exemplos identificados como ilustrativos.",
  },
  {
    slug: "helitcar",
    name: "HelitCar",
    video: "work/helitcar/scroll.mp4",
    pos: "50% 22%",
    art: { kind: "photo" },
    present: "cinema",
    demo: "video",
    category: "Site · Estética automotiva",
    services: ["Desenvolvimento web", "Design digital"],
    status: "conceito",
    statusDetail: "Conceito · demonstração não oficial",
    summary: "Um lava jato tratado como lançamento de carro esportivo — e um carro que se lava com a rolagem.",
    theme: { bg: "#0B0B0C", ink: "#F5F5F3", accent: "#F2C40F" },
    cover: { desktop: w("helitcar", "hero"), mobile: w("helitcar", "m-hero") },
    gallery: [
      { src: w("helitcar", "hero"), alt: "Abertura do site HelitCar com Porsche amarelo", caption: "Abertura", device: "desktop" },
      { src: w("helitcar", "lavar"), alt: "Efeito de lavagem conforme a rolagem", caption: "Role para lavar", device: "desktop" },
      { src: w("helitcar", "limpo"), alt: "Carro limpo após o efeito de rolagem", caption: "Olhe de perto", device: "desktop" },
      { src: w("helitcar", "servicos"), alt: "Seção Seis etapas. Um padrão.", caption: "Seis etapas", device: "desktop" },
      { src: w("helitcar", "polimento"), alt: "Seção de polimento técnico", caption: "Serviços", device: "desktop" },
      { src: w("helitcar", "m-hero"), alt: "Versão mobile da abertura da HelitCar", device: "mobile" },
      { src: w("helitcar", "m-2"), alt: "Versão mobile do efeito de lavagem", device: "mobile" },
    ],
    concept:
      "Demonstração não oficial para a HelitCar, lava jato e estética automotiva em Goiânia. A proposta: tratar cuidado automotivo com a linguagem cinematográfica das marcas esportivas.",
    interfaceText:
      "Tipografia condensada monumental, preto e grafite, e a fotografia real de um Porsche 911 do perfil da empresa como protagonista. O momento central é um efeito de sujo para limpo controlado pela rolagem.",
    development:
      "Página única com GSAP e ScrollTrigger: cenas fixadas, revelações por máscara e uma faixa de palavras em movimento. O efeito de lavagem é marcado como ilustrativo.",
    features: [
      "Efeito de lavagem sincronizado com a rolagem",
      "Seis serviços apresentados em sequência",
      "Galeria e seção sobre a empresa",
      "Contato com os dados públicos da empresa",
    ],
    stack: ["HTML", "CSS", "JavaScript", "GSAP", "ScrollTrigger"],
    privacy: "Efeito ilustrativo sobre fotografia do perfil da empresa. Serviços sujeitos à confirmação da HelitCar.",
  },
  {
    slug: "franca-maps",
    name: "França Maps",
    present: "graphic",
    demo: "video",
    category: "Sistema · Rede credenciada em mapa",
    services: ["Sistemas personalizados", "Design digital"],
    status: "interno",
    statusDetail: "Ferramenta interna · versão final aprovada",
    summary: "A rede de planos de saúde num mapa: consultar, comparar e levar em PDF para o cliente.",
    theme: { bg: "#081D36", ink: "#F1F5F9", accent: "#F97316" },
    illustration: "map",
    gallery: [],
    concept:
      "Ferramenta interna dos vendedores e corretores da Corretora e Assessoria França para consultar e comparar redes credenciadas de planos de saúde em um mapa. Começa por Goiânia e Aparecida de Goiânia, com arquitetura preparada para expansão nacional.",
    interfaceText:
      "Azul-marinho, laranja e branco, com a assinatura “Sua saúde, mais perto de você.”. A interface prioriza seletores de estado e cidade, fichas dos estabelecimentos e exportação da rede em PDF, no computador e no celular.",
    development:
      "Mapa interativo com MapLibre e painel administrativo de importação por CSV e JSON. Preparado para integração futura com o Cotador França.",
    features: [
      "Mapa interativo da rede credenciada",
      "Comparação de redes entre planos",
      "Fichas de estabelecimentos",
      "Exportação da rede em PDF",
      "Painel administrativo com importação CSV e JSON",
    ],
    stack: ["MapLibre", "JavaScript"],
    privacy: "Ferramenta interna: no lugar de capturas, uma ilustração. A base de dados não é exibida.",
  },
  {
    slug: "cotador-franca",
    name: "Cotador França",
    video: "work/cotador-franca/scroll.mp4",
    pos: "0% 0%",
    art: { kind: "field", field: "#0E2235", field2: "#E2681F" },
    present: "iso",
    demo: "video",
    category: "Sistema · Cotação de planos de saúde",
    services: ["Sistemas personalizados", "Design digital"],
    status: "interno",
    statusDetail: "Original em produção · versão 2.0 em desenvolvimento",
    summary: "Uma cotação inteira numa tela: praça, vidas por faixa etária, planos e a prévia da proposta.",
    theme: { bg: "#0E2235", ink: "#EEF3F7", accent: "#E2681F" },
    cover: { desktop: w("cotador-franca", "hero"), mobile: w("cotador-franca", "m-hero") },
    gallery: [
      { src: w("cotador-franca", "hero"), alt: "Tela de nova cotação do Cotador França 2.0", caption: "Nova cotação", device: "desktop" },
      { src: w("cotador-franca", "planos"), alt: "Lista de planos disponíveis no Cotador França 2.0", caption: "Planos disponíveis", device: "desktop" },
      { src: w("cotador-franca", "m-hero"), alt: "Cotação no celular", device: "mobile" },
      { src: w("cotador-franca", "m-2"), alt: "Planos no celular", device: "mobile" },
    ],
    concept:
      "Sistema de cotação de planos de saúde da Corretora e Assessoria França. O Cotador original está em produção; a versão 2.0 é construída de forma independente, sem alterar o original nem usar o banco de produção.",
    interfaceText:
      "Uma tela de trabalho em três passos — onde e para quem, vidas por faixa etária, planos disponíveis — com a prévia da proposta sempre visível ao lado. Áreas de comparador e catálogo completam a versão.",
    development:
      "Catálogo carregado de um arquivo de dados extraído dos documentos das operadoras, com aviso de valores em homologação até a conferência documental.",
    features: [
      "Filtros por UF, cidade, tipo de contratação e reembolso",
      "Vidas por faixa etária",
      "Prévia da proposta com desconto e taxa de adesão",
      "Comparador e catálogo de planos",
    ],
    stack: ["HTML", "CSS", "JavaScript", "JSON"],
    privacy: "Imagens da versão 2.0. Valores em homologação, sem caráter de proposta comercial.",
  },
  {
    slug: "franca-360",
    name: "França 360",
    pos: "0% 0%",
    art: { kind: "fan", field: "#1A3BB3", field2: "#0C1B47" },
    present: "tabs",
    demo: "tabs",
    category: "Sistema · Operação comercial",
    services: ["Sistemas personalizados", "Design digital"],
    status: "interno",
    statusDetail: "Plataforma própria · uso interno",
    summary: "“O checklist da França, agora no seu bolso.” Vendas, produção e remuneração num só lugar.",
    theme: { bg: "#0C1B47", ink: "#F3F6FF", accent: "#FF7A1A" },
    cover: { desktop: w("franca-360", "hero"), mobile: w("franca-360", "m-hero") },
    gallery: [
      { src: w("franca-360", "login"), alt: "Tela de entrada do França 360", caption: "Entrada", device: "desktop" },
      { src: w("franca-360", "hero"), alt: "Painel inicial do vendedor no França 360, com valores zerados", caption: "Início do vendedor", device: "desktop" },
      { src: w("franca-360", "nova-venda"), alt: "Formulário de nova venda no França 360", caption: "Nova venda", device: "desktop" },
      { src: w("franca-360", "meta"), alt: "Tela Minha Meta no França 360", caption: "Minha meta", device: "desktop" },
      { src: w("franca-360", "conquista"), alt: "Tela Conquista Premiada no França 360", caption: "Conquista premiada", device: "desktop" },
      { src: w("franca-360", "m-hero"), alt: "Início do França 360 no celular", device: "mobile" },
      { src: w("franca-360", "m-2"), alt: "Nova venda no celular", device: "mobile" },
      { src: w("franca-360", "m-3"), alt: "Minha meta no celular", device: "mobile" },
    ],
    concept:
      "Plataforma própria da Corretora e Assessoria França para a operação comercial. Cada vendedor lança suas vendas e acompanha produção e remuneração; a diretoria tem a sua própria área.",
    interfaceText:
      "Barra lateral azul-marinho, ações em laranja e cartões claros. No celular, a navegação vai para a base da tela com as quatro ações mais usadas: início, nova venda, minhas vendas e financeiro.",
    development:
      "Interface responsiva pensada para o celular, organizada por módulos: início, nova venda, minhas vendas, financeiro, pagamentos, comissão, meta, ranking, campanhas, conquista premiada e perfil.",
    features: [
      "Lançamento de vendas com produto, origem do lead e vidas",
      "Acompanhamento de vendas por status",
      "Financeiro com comissão base, bônus e previsão",
      "Meta mensal com progresso",
      "Conquista premiada por praça",
      "Áreas separadas para vendedor e diretoria",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    privacy: "Capturas anonimizadas: nomes e valores reais foram ocultados ou zerados.",
  },
  {
    slug: "franca-conecta",
    name: "França Conecta",
    category: "Projeto · Corretora e Assessoria França",
    services: [],
    status: "documentacao",
    statusDetail: "Estudo de caso em preparação",
    summary: "Imagens e estudo de caso a caminho.",
    theme: { bg: "#141414", ink: "#EFEAE0", accent: "#FF4B23" },
    gallery: [],
    concept: "",
    interfaceText: "",
    development: "",
    features: [],
    stack: [],
  },
  {
    slug: "agenda-franca",
    name: "Agenda França",
    category: "Projeto · Corretora e Assessoria França",
    services: [],
    status: "documentacao",
    statusDetail: "Estudo de caso em preparação",
    summary: "Imagens e estudo de caso a caminho.",
    theme: { bg: "#16130F", ink: "#EFEAE0", accent: "#FF4B23" },
    gallery: [],
    concept: "",
    interfaceText: "",
    development: "",
    features: [],
    stack: [],
  },
  {
    slug: "franca-estudio",
    name: "França Estúdio",
    category: "Projeto · Corretora e Assessoria França",
    services: [],
    status: "documentacao",
    statusDetail: "Estudo de caso em preparação",
    summary: "Imagens e estudo de caso a caminho.",
    theme: { bg: "#111213", ink: "#EFEAE0", accent: "#FF4B23" },
    gallery: [],
    concept: "",
    interfaceText: "",
    development: "",
    features: [],
    stack: [],
  },
  {
    slug: "zapconnect",
    name: "ZapConnect",
    video: "work/zapconnect/scroll.mp4",
    pos: "0% 0%",
    art: { kind: "field", field: "#0F3B27", field2: "#2BD47A" },
    present: "device",
    demo: "video",
    category: "Sistema · Campanhas no WhatsApp",
    services: ["Sistemas personalizados", "Automação com IA"],
    status: "desenvolvimento",
    statusDetail: "Etapa 1 · interface e estrutura",
    summary: "Contatos, campanhas e lotes de mensagens com aprovação humana — e um rascunho de IA local.",
    theme: { bg: "#0B2418", ink: "#EEF7F1", accent: "#2BD47A" },
    cover: { desktop: w("zapconnect", "hero"), mobile: w("zapconnect", "m-hero") },
    gallery: [
      { src: w("zapconnect", "hero"), alt: "Tela de novo disparo do ZapConnect com pré-visualização da mensagem", caption: "Novo disparo", device: "desktop" },
      { src: w("zapconnect", "audiencia"), alt: "Escolha de audiência por base, DDD ou planilha", caption: "Audiência", device: "desktop" },
      { src: w("zapconnect", "envio"), alt: "Configuração de quando enviar e tamanho do lote", caption: "Lotes e agenda", device: "desktop" },
      { src: w("zapconnect", "m-hero"), alt: "Novo disparo no celular", device: "mobile" },
      { src: w("zapconnect", "m-2"), alt: "Texto e variáveis no celular", device: "mobile" },
    ],
    concept:
      "Plataforma para gerenciar contatos e campanhas comerciais pelo WhatsApp, construída com custo adicional zero: sem APIs pagas, servidores ou serviços externos.",
    interfaceText:
      "Fluxo de disparo em etapas — informações, texto e variáveis, audiência, quando enviar — com a pré-visualização da mensagem ao lado. Uma única aprovação libera a fila.",
    development:
      "Nesta etapa, só interface e estrutura: o envio real está desativado e os lotes rodam em modo de simulação. Rascunhos de texto podem vir de uma IA executada localmente.",
    features: [
      "Audiência por base completa, DDD ou planilha CSV e Excel",
      "Variáveis personalizadas no texto",
      "Envio imediato ou agendado, em lotes com intervalo",
      "Simulação de lote antes de qualquer envio",
      "Rascunhos por IA local",
    ],
    stack: ["HTML", "CSS", "JavaScript", "IA local"],
    privacy: "Sem conexão com o WhatsApp nesta etapa. Nenhuma mensagem real é enviada.",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const nextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
