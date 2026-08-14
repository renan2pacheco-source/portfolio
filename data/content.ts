// =============================================================
// CONTEÚDO DO PORTFÓLIO — Renan Nunes Pacheco
// Edite aqui pra atualizar o site focado em Educação Física.
// =============================================================

export const profile = {
  name: 'Renan Pacheco',
  fullName: 'Renan Nunes Pacheco',
  initials: 'RP',
  title: 'Currículo',
  tagline: 'Currículo profissional',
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
  subtitle: 'Educação Física | Nutrição',
  description:
    'Foco em musculação prática, reabilitação física adaptada, atendimento de populações especiais e otimização operacional com tecnologia.',
  ctaPrimary: 'Experiência',
  ctaSecondary: 'Baixar CV',
  availableBadge: 'Disponível como Instrutor / Personal',
}

// Sobre — texto corrido, sem repetir skills
export const about = {
  intro: 'Saúde e Movimento.',
  paragraphs: [
    'Estudante de Bacharelado em Educação Física e Nutrição na UniCesumar. Praticante há 8 anos de musculação, atuo há 4 anos com atendimento personalizado, montagem de treinos, hipertrofia e emagrecimento.',
    'Especializado na prescrição adaptada para populações especiais (idosos, obesos e limitações articulares), garantindo biomecânica correta e segurança.',
    'Diferencial prático em vendas, negociação direta e atendimento ao cliente. Utilizo Inteligência Artificial para agilizar a criação de rotinas administrativas, planilhas avançadas de progresso e design gráfico promocional (Canva/Figma).'
  ],
  qualities: [
    'Atendimento & Vendas',
    'Biomecânica & Segurança',
    'Idosos & Limitados Físicos',
    'Automação por IA',
    'Design Gráfico (Redes)',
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
    name: 'Prescrição de Treino',
    description: 'Periodização científica',
    iconKey: 'word',
    current: true,
  },
  {
    name: 'Biomecânica Aplicada',
    description: 'Segurança e correções físicas',
    iconKey: 'vscode',
    current: true,
  },
  {
    name: 'Populações Especiais',
    description: 'Idosos, obesos e limitação de articulações',
    iconKey: 'googledocs',
    current: true,
  },
  {
    name: 'Atendimento & Vendas',
    description: 'Comunicação e captação de alunos',
    iconKey: 'opencode',
    current: true,
  },
  {
    name: 'Inteligência Artificial',
    description: 'Automação de rotinas com IA',
    iconKey: 'chatgpt',
    current: true,
  },
  {
    name: 'Design Gráfico & Social',
    description: 'Materiais visuais no Figma/Canva',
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
    name: '2022 - Presente: Atendimento & Prescrição',
    description:
      '4 anos de atendimento personalizado e acompanhamento prático na montagem de rotinas p/ hipertrofia e emagrecimento.',
    tags: ['Personal', 'Treinamento', 'Acompanhamento'],
    color: 'yellow',
  },
  {
    name: '2023 - Presente: Populações Especiais',
    description:
      'Fortalecimento e treino adaptado com excelente taxa de adesão para idosos, obesos e reabilitação de articulações.',
    tags: ['Segurança', 'Idosos', 'Adaptação'],
    color: 'pink',
  },
  {
    name: '2022 - Presente: Vendas & Negociação',
    description:
      'Atuação ativa no relacionamento com o cliente, fechamento de planos personalizados e pós-atendimento dinâmico.',
    tags: ['Vendas', 'Atendimento', 'Fidelização'],
    color: 'blue',
  },
  {
    name: '2024 - Presente: Gestão & Automação IA',
    description:
      'Criação de artes para redes sociais (Canva/Figma), automações por Inteligência Artificial e controle de dados.',
    tags: ['Design', 'Social Media', 'Produtividade'],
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
