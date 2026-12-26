// =============================================================
// CONTEÚDO DO PORTFÓLIO — Renan Nunes Pacheco
// Conteúdo do currículo profissional.
// =============================================================

export const profile = {
  name: 'Renan Pacheco',
  fullName: 'Renan Nunes Pacheco',
  initials: 'RP',
  title: 'Tecnologia, suporte e automação',
  tagline: 'Soluções digitais com visão prática de negócio',
  location: 'Vale do Anari, RO — Brasil',
  email: 'renan2pacheco@gmail.com',
  whatsapp: {
    number: '5569992114236',
    display: '(69) 99211-4236',
    link: 'https://wa.me/5569992114236',
  },
  links: {
    github: 'https://github.com/renan2pacheco-source',
    instagram: 'https://instagram.com/nucleo_digit4l',
    whatsapp: 'https://wa.me/5569992114236',
    email: 'mailto:renan2pacheco@gmail.com',
  },
  cvUrl: `${process.env.NODE_ENV === 'production' ? '/portfolio' : ''}/Curriculo_Renan_Nunes_Pacheco_Visual.pdf`,
}

// Hero — texto exibido na capa
export const hero = {
  greeting: 'Olá, eu sou',
  subtitle: 'Suporte técnico | Desenvolvimento web | Automação com IA',
  description:
    'Profissional com experiência em suporte técnico, manutenção de computadores, projetos de engenharia e criação de soluções digitais. Em formação contínua em tecnologia, produto e automação.',
  ctaPrimary: 'Experiência',
  ctaSecondary: 'Baixar CV',
  availableBadge: 'Disponível para oportunidades remotas e presenciais',
}

// Sobre — texto corrido, sem repetir skills
export const about = {
  intro: 'Tecnologia aplicada a problemas reais.',
  paragraphs: [
    'Atuo com suporte técnico, manutenção e configuração de computadores, atendimento a usuários e organização de fluxos de trabalho.',
    'Desenvolvo soluções digitais com Python, TypeScript, React, FastAPI, SQLite, Git e Linux. Meu principal projeto é o FOKUS, uma plataforma de treino e nutrição com backend, frontend, aplicativo Android, GPS, sincronização offline e automações.',
    'Também tenho experiência com projetos de engenharia civil, desenho técnico, relacionamento com clientes, vendas e criação de materiais digitais. Busco oportunidades em suporte técnico, desenvolvimento web, automação, QA e operações de tecnologia.'
  ],
  qualities: [
    'Suporte técnico',
    'Desenvolvimento web',
    'Automação com IA',
    'Organização de processos',
    'Atendimento e comunicação',
  ],
}

// Palavras que giram no hero (verbos curtos, sem duplicar competências)
// Navegação principal
export const navLinks = [
  { name: 'Sobre', href: '#sobre' },
  { name: 'Habilidades', href: '#habilidades' },
  { name: 'Experiência', href: '#entrego' },
  { name: 'Contato', href: '#contato' },
]

// =============================================================
// HABILIDADES — Stack atual (com tag "atual") + experiência
// =============================================================
export const skills = [
  // --- Em uso atual (daily driver) ---
  {
    name: 'Python & FastAPI',
    description: 'APIs, automações e backend',
    iconKey: 'python',
    current: true,
  },
  {
    name: 'React & TypeScript',
    description: 'Interfaces web e produtos digitais',
    iconKey: 'typescript',
    current: true,
  },
  {
    name: 'Suporte técnico',
    description: 'Manutenção e atendimento a usuários',
    iconKey: 'windows',
    current: true,
  },
  {
    name: 'Linux & Git',
    description: 'Ambiente, versionamento e deploy',
    iconKey: 'cachyos',
    current: true,
  },
  {
    name: 'Automação e IA',
    description: 'Agentes, MCP e integração de ferramentas',
    iconKey: 'chatgpt',
    current: true,
  },
  {
    name: 'Projetos digitais',
    description: 'FOKUS: produto web e aplicativo Android',
    iconKey: 'figma',
    current: true,
  },

  // --- Experiência anterior ---
  { name: 'Canva',         iconKey: 'canva',       current: false },
  { name: 'Figma',         iconKey: 'figma',       current: false },
  { name: 'Illustrator',   iconKey: 'illustrator', current: false },
  { name: 'Excel / Sheets',iconKey: 'excel',       current: false },
  { name: 'Windows',       iconKey: 'windows',     current: false },
]

// =============================================================
// COMPETÊNCIAS / EXPERIÊNCIA PROFISSIONAL
// =============================================================
export const competencies = [
  {
    name: 'Suporte técnico e manutenção',
    description:
      'Manutenção, configuração e suporte a computadores, redes básicas e usuários.',
    tags: ['Suporte', 'Hardware', 'Atendimento'],
    color: 'yellow',
  },
  {
    name: 'Projetos de engenharia civil',
    description:
      'Desenho técnico, interpretação, organização e apoio à elaboração de projetos para prefeituras.',
    tags: ['AutoCAD', 'Civil 3D', 'Projetos'],
    color: 'pink',
  },
  {
    name: 'Freelancer — soluções digitais',
    description:
      'Criação de sites, dashboards, sistemas personalizados, automações e integrações.',
    tags: ['Web', 'Automação', 'SaaS'],
    color: 'blue',
  },
  {
    name: 'FOKUS — produto digital',
    description:
      'Plataforma de treino e nutrição com FastAPI, React, Android, SQLite, GPS e sincronização offline.',
    tags: ['Python', 'React', 'Android'],
    color: 'green',
  },
]

// =============================================================
// FORMAÇÃO ACADÊMICA
// =============================================================
export const education = [
  {
    course: 'Educação Física (Bacharelado)',
    institution: 'UniCesumar',
    period: 'Cursando',
    note: 'Foco em biomecânica e fisiologia.',
  },
  {
    course: 'Nutrição',
    institution: 'UniCesumar',
    period: 'Cursando',
    note: 'Foco em sinergia metabólica e hábitos.',
  },
]

// =============================================================
// IDIOMAS
// =============================================================
export const languages = [
  { name: 'Português', level: 'Nativo' },
  { name: 'Inglês', level: 'Intermediário' },
]
