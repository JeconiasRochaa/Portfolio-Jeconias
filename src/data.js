// ============================================================
//  ARQUIVO DE CONFIGURAÇÃO — edite aqui, sem mexer no resto.
//  Dica: deixe um link como "" (vazio) para ele não aparecer.
// ============================================================

export const profile = {
  name: "Jeconias Rocha",
  brand: "jeconias.dev",
  role: "Desenvolvedor Web Júnior",
  location: "Alagoas, Brasil",
  availability: "Aberto a vagas e projetos freelance",
  headline: "Eu construo interfaces",
  headlineAccent: "que as pessoas usam.",
  intro:
    "Sou Jeconias Rocha, desenvolvedor web júnior. Transformo ideias em sites e sistemas rápidos, acessíveis e bem acabados, com código limpo e atenção a cada detalhe.",
  aboutTitle: "Júnior no cargo, sênior na vontade de aprender",
  about:
    "Comecei a programar por curiosidade e não parei mais. Gosto de resolver problemas reais, ler documentação e entregar telas que funcionam bem no celular de qualquer pessoa. Trabalho bem em equipe e peço ajuda sem medo.",
};

// ---------- CONTATOS ----------
export const contact = {
  email: "jeconiasrochaa@gmail.com",
  // WhatsApp: só números, com país e DDD. Ex.: 5582999999999
  whatsapp: "5582981845421",
  whatsappMessage: "Olá, Jeconias! Vi seu portfólio e gostaria de conversar.",
  phone: "", // opcional. Ex.: "(82) 99999-9999"
};

// ---------- REDES SOCIAIS E LINKS ----------
// Adicione, remova ou reordene à vontade.
export const socials = [
  { label: "GitHub", url: "https://github.com/seu-usuario" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/jeconias-rocha-b56495302/" },
  { label: "Instagram", url: "" },
  { label: "Currículo (PDF)", url: "" }, // ex.: "/curriculo.pdf" (coloque o arquivo na pasta public)
];

// ---------- TECNOLOGIAS (faixa em movimento) ----------
export const skills = ["HTML", "CSS", "JavaScript", "React", "Git", "Figma", "Node.js", "Acessibilidade", "APIs REST", "Responsivo"];

// ---------- PROJETOS ----------
// EXEMPLOS FICTÍCIOS: troque pelos seus projetos reais.
export const projects = [
  {
    title: "Painel de finanças pessoais",
    description:
      "App para registrar gastos e ver para onde o dinheiro vai, com gráficos por categoria e metas mensais. Funciona offline e guarda tudo no navegador.",
    tags: ["React", "Chart.js", "LocalStorage"],
    demoUrl: "https://bomcorte.vercel.app",
    repoUrl: "#",
  },
  {
    title: "Lanchonete com emissão de nota de pedido",
    description:
      "E-commerce de demonstração com busca, filtros e carrinho. Foco em desempenho, com imagens otimizadas e carregamento rápido.",
    tags: ["JavaScript", "CSS Grid", "API REST"],
    demoUrl: "https://mc-lanches.vercel.app",
    repoUrl: "#",
  },
  {
    title: "Agenda para barbearia",
    description:
      "Sistema de agendamento com horários disponíveis em tempo real e confirmação por WhatsApp. Feito para um cliente real do meu bairro.",
    tags: ["HTML", "JavaScript", "Firebase"],
    demoUrl: "#",
    repoUrl: "#",
  },
];

// ---------- NÚMEROS (use só o que for verdadeiro) ----------
export const stats = [
  { value: "12+", label: "projetos publicados" },
  { value: "1 ano", label: "de estudo e prática diária" },
  { value: "100%", label: "responsivo, do celular ao desktop" },
  { value: "3", label: "projetos com clientes reais" },
];

export const learning = "TypeScript, Node.js e testes automatizados.";

// ---------- TRAJETÓRIA (do mais recente para o mais antigo) ----------
export const journey = [
  { period: "2026", title: "Projetos freelance", place: "Autônomo", text: "Sites e sistemas para pequenos negócios, do design à publicação." },
  { period: "2025", title: "Curso de desenvolvimento web", place: "Nome da instituição", text: "HTML, CSS, JavaScript e React, com projetos práticos a cada módulo." },
  { period: "2024", title: "Primeiras linhas de código", place: "Autodidata", text: "Estudo diário com documentação, vídeos e muitos erros que viraram aprendizado." },
];

// ---------- CORES DE DESTAQUE (as bolinhas do topo) ----------
export const accents = [
  { name: "Violeta", color: "#6C4DFF" },
  { name: "Rosa", color: "#E8325D" },
  { name: "Verde", color: "#0E9F6E" },
  { name: "Laranja", color: "#F08A00" },
];
