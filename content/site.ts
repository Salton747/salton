/**
 * Configuração geral do site.
 * Preencha os canais de contato para ativar os botões de envio do formulário.
 * Enquanto estiverem vazios, o formulário monta o briefing e oferece "Copiar".
 */
export const site = {
  name: "SALTON",
  tagline: "Estúdio digital independente",
  description:
    "SALTON é um estúdio digital independente de design, desenvolvimento web, sistemas inteligentes e automações.",
  /** Ex.: "5562999999999" (só números, com DDI). */
  whatsapp: "",
  /** Ex.: "contato@seudominio.com" */
  email: "",
  /** Ex.: "https://instagram.com/salton" */
  instagram: "",
  year: 2026,
};

export const services = [
  {
    id: "web",
    name: "Desenvolvimento web",
    line: "Sites que se comportam como produto.",
    text: "Sites institucionais e páginas de lançamento com direção de arte própria, movimento com intenção e código preparado para crescer.",
    items: ["Sites institucionais", "Landing pages", "Portfólios", "Experiências interativas"],
    projects: ["nexa", "helitcar", "atelie-77"],
  },
  {
    id: "sistemas",
    name: "Sistemas personalizados",
    line: "Ferramentas feitas para a operação real.",
    text: "Plataformas internas desenhadas a partir da rotina de quem usa: cotação, vendas, metas, mapas e painéis.",
    items: ["Plataformas internas", "Painéis", "Cotadores", "Mapas e consultas"],
    projects: ["franca-360", "cotador-franca", "franca-maps"],
  },
  {
    id: "design",
    name: "Design digital",
    line: "Interface antes de tela.",
    text: "Arquitetura de informação, interface e sistema visual pensados juntos — no computador e no celular.",
    items: ["UI e UX", "Protótipos", "Design responsivo", "Direção de arte"],
    projects: ["franca-360", "zapconnect", "nexa"],
  },
  {
    id: "identidade",
    name: "Identidade visual",
    line: "Uma marca que aguenta ser vista de perto.",
    text: "Logotipo, tipografia, cor e aplicações — construídos para funcionar em tela, em movimento e no mundo.",
    items: ["Logotipo", "Tipografia e cor", "Guia de marca", "Aplicações digitais"],
    projects: ["atelie-77"],
  },
  {
    id: "ia",
    name: "Automação com IA",
    line: "Menos tarefa repetida. Mais decisão.",
    text: "Fluxos que organizam contatos, mensagens e processos, com aprovação humana onde ela importa.",
    items: ["Automação de processos", "Fluxos de mensagens", "IA aplicada", "Integrações"],
    projects: ["zapconnect", "nexa"],
  },
];
