// Datas no formato "AAAA-MM". O tempo de casa é calculado sozinho.
export const experiences = [
  {
    start: "2026-11",
    end: null, // null = emprego atual
    role: "Desenvolvedor de Software",
    company: "Lippaus",
    logo: "/lippaus.png",
    location: "Cariacica, ES · Híbrido · Estágio",
    description:
      "Desenvolvo as aplicações web e mobile da Lippaus, criando novas funcionalidades, corrigindo bugs e integrando as telas com as APIs.",
    details: [
      "Front-end web de uma plataforma B2C de pedidos para o varejo de bebidas, concluída em 12 dias, a entrega mais rápida da empresa.",
      "Jornada completa do cliente: cadastro e login, catálogo com busca e categorias, carrinho, endereços, checkout e acompanhamento de pedidos.",
      "Validações com Zod em cadastros e pedidos, com mensagens de erro claras para o usuário.",
      "Claude Code como apoio na escrita e na revisão de código.",
      "Uso de Docker e Git no dia a dia, com Conventional Commits.",
    ],
    technologies: [
      {
        name: "HTML5",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      },
      {
        name: "CSS3",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      },
      {
        name: "JavaScript",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
      },
      {
        name: "TypeScript",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
      },
      {
        name: "React.js",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
      },
      {
        name: "Next.js",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg",
      },
      {
        name: "React Native",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/reactnative/reactnative-original.svg",
      },
      {
        name: "Zod",
        svg: "https://cdn.jsdelivr.net/gh/colinhacks/zod@v3.23.8/logo.svg",
      },
      {
        name: "Git",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
      },
      {
        name: "GitHub",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
      },
      {
        name: "Docker",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
      },
      {
        name: "Claude Code",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/claude/claude-original.svg",
      },
    ],
  },
  {
    start: "2024-01",
    end: "2025-12",
    role: "Desenvolvedor Full Stack",
    company: "WON",
    logo: "/won.png",
    location: "Vila Velha, ES · Híbrido · Meio período",
    description:
      "Desenvolvi e evoluí sistemas web, portais e APIs para sindicatos e conselhos profissionais do Espírito Santo, do levantamento de requisitos à publicação.",
    details: [
      "Sistema de gestão do SINTRABEL (Sindicato dos Cabeleireiros do ES), que reuniu mais de 32 mil cadastros de profissionais em uma única plataforma e reduziu o trabalho manual.",
      "Módulo de campanhas via WhatsApp, com envio de textos e imagens para toda a base ou por categoria.",
      "Portal institucional do SINTRABEL, seguindo o modelo de layout e os requisitos governamentais.",
      "Portal institucional do CRTR 13ª Região (Conselho Regional de Técnicos em Radiologia do ES), desenvolvido por completo.",
      "Evolução contínua dos sistemas: novas funcionalidades, correção de bugs, integração de APIs REST e publicação via cPanel e FTP.",
    ],
    technologies: [
      {
        name: "HTML5",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      },
      {
        name: "CSS3",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      },
      {
        name: "Tailwind",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
      },
      {
        name: "JavaScript",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      },
      {
        name: "MySQL",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
      },
      {
        name: "APIs REST",
        svg: "https://miro.medium.com/1*J3G3akaMpUOLegw0p0qthA.png",
      },
      {
        name: "Git",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      },
      {
        name: "PHP",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
      },
      {
        name: "Bootstrap",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
      },
      { name: "cPanel" },
      { name: "FTP" },
      {
        name: "ChatGPT",
        svg: "https://cdn.jsdelivr.net/npm/simple-icons@13/icons/openai.svg",
      },
      {
        name: "Grok",
        svg: "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.102.0/icons/grok.svg",
      },
    ],
  },
];

const MONTHS = [
  "jan", "fev", "mar", "abr", "mai", "jun",
  "jul", "ago", "set", "out", "nov", "dez",
];

const toMonthIndex = (yearMonth) => {
  if (!yearMonth) {
    const now = new Date();
    return now.getFullYear() * 12 + now.getMonth();
  }
  const [year, month] = yearMonth.split("-").map(Number);
  return year * 12 + month - 1;
};

// Conta o mês de entrada e o de saída, como o LinkedIn
const countMonths = ({ start, end }) =>
  Math.max(toMonthIndex(end) - toMonthIndex(start) + 1, 1);

const formatMonth = (yearMonth) => {
  const [year, month] = yearMonth.split("-").map(Number);
  return `${MONTHS[month - 1]} de ${year}`;
};

export const formatPeriod = ({ start, end }) =>
  `${formatMonth(start)} – ${end ? formatMonth(end) : "o momento"}`;

export const formatDuration = (experience) => {
  const total = countMonths(experience);
  const years = Math.floor(total / 12);
  const months = total % 12;

  return [
    years && `${years} ${years === 1 ? "ano" : "anos"}`,
    months && `${months} ${months === 1 ? "mês" : "meses"}`,
  ]
    .filter(Boolean)
    .join(" e ");
};

// Base do contador "X+ anos": sobe 1 ano sempre em setembro.
// É set/2024, e não jan/2024, para descontar o intervalo entre a WON e a Lippaus.
const EXPERIENCE_SINCE = "2024-09";

export const totalYears = Math.floor(
  (toMonthIndex() - toMonthIndex(EXPERIENCE_SINCE)) / 12,
);
