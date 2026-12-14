export interface ProjectImage {
  src?: string
  alt: string
}

export interface Project {
  id: string
  number: string
  category: string
  title: string
  summary: string
  challenge: string
  solution: string
  tech: string[]
  image?: string
  images?: ProjectImage[]
  demo?: string
  github?: string
}

export const PROFILE = {
  name: 'Anderson Paulo de Sousa',
  brand: 'anderson',
  role: 'Desenvolvedor Full-Stack',
  location: 'Ferraz de Vasconcelos, SP',
  year: 2026,
  email: 'mailto:anderfilhopaulo@gmail.com',
  github: 'https://github.com/andypaulo',
  linkedin: 'https://www.linkedin.com/in/andersonsousa12/',
}

export const PROJECTS: Project[] = [
  {
    id: 'manga-e-lamen',
    number: '01',
    category: 'full-stack',
    title: 'Manga & Lamen',
    summary: 'E-commerce de mangás e lamen com front-end e API próprios.',
    challenge: 'Integrar vitrine, carrinho, pedidos e gestão em uma jornada simples.',
    solution: 'Front-end e API próprios conectando compra e administração.',
    tech: ['TypeScript', 'Node.js', 'Fastify', 'Prisma', 'SQLite'],
    demo: 'https://mangaelamen-site.vercel.app/',
    github: 'https://github.com/andypaulo/mangaelamen-site-ts',
    image: '/images/manga-e-lamen/01-vitrine.webp',
    images: [
      {
        src: '/images/manga-e-lamen/01-vitrine.webp',
        alt: 'Vitrine do acervo de mangás com filtros de busca no Manga & Lamen',
      },
      {
        src: '/images/manga-e-lamen/02-produto.webp',
        alt: 'Página de detalhes do produto no Manga & Lamen',
      },
      {
        src: '/images/manga-e-lamen/03-carrinho.webp',
        alt: 'Carrinho de compras e resumo do pedido no Manga & Lamen',
      },
      {
        src: '/images/manga-e-lamen/04-compras.webp',
        alt: 'Histórico de compras e acompanhamento de entrega no Manga & Lamen',
      },
      {
        src: '/images/manga-e-lamen/05-admin-produtos.webp',
        alt: 'Painel de gerenciamento de produtos e estoque no Manga & Lamen',
      },
      {
        src: '/images/manga-e-lamen/06-admin-pedidos.webp',
        alt: 'Painel de gerenciamento de pedidos no Manga & Lamen',
      },
      {
        src: '/images/manga-e-lamen/07-login.webp',
        alt: 'Tela de login do cliente no Manga & Lamen',
      },
    ],
  },
  {
    id: 'sistema-de-tickets',
    number: '02',
    category: 'full-stack',
    title: 'Sistema de Tickets',
    summary:
      'Plataforma de abertura e acompanhamento de chamados para a Seygo, com front-end e back-end.',
    challenge: 'Centralizar solicitações e facilitar o acompanhamento dos atendimentos.',
    solution: 'Fluxo integrado de abertura, status e histórico de chamados.',
    tech: ['React', 'TypeScript', 'Tailwind', 'Node.js', 'Express', 'SQLite'],
  },
  {
    id: 'interface-api-emails',
    number: '03',
    category: 'front-end',
    title: 'Interface de API de E-mails',
    summary:
      'Interface desenvolvida como freelancer para a Seygo, com cadastro de templates de e-mail e configuração de rotinas de envio automático e recorrente aos destinatários definidos.',
    challenge: 'Simplificar a configuração de templates e envios recorrentes.',
    solution: 'Interface para gerenciar templates, rotinas, horários e destinatários.',
    tech: ['React', 'TypeScript', 'Tailwind'],
    image: '/images/api-emails/01-templates.webp',
    images: [
      {
        src: '/images/api-emails/01-templates.webp',
        alt: 'Tela Meus Templates da Interface de API de E-mails da Seygo',
      },
      {
        src: '/images/api-emails/02-rotinas.webp',
        alt: 'Tela Minhas Rotinas da Interface de API de E-mails da Seygo',
      },
      {
        src: '/images/api-emails/03-nova-rotina.webp',
        alt: 'Modal de criação de nova rotina de envio automático',
      },
      {
        src: '/images/api-emails/04-criar-envio.webp',
        alt: 'Modal de criação de envio de e-mail com importação por Excel',
      },
      {
        src: '/images/api-emails/05-login.webp',
        alt: 'Tela de acesso por token à Interface de API de E-mails da Seygo',
      },
    ],
  },
]

export const ABOUT_SKILLS = [
  'React.js',
  'TypeScript',
  'JavaScript',
  'Tailwind CSS',
  'HTML & CSS',
  'Node.js',
  'Express',
  'Fastify',
  'Prisma',
  'SQLite',
  'Git',
]

export const EXPERIENCE = [
  { period: '2024 — 2026', title: 'Graduado em Análise e Desenvolvimento de Sistemas — UNINOVE' },
  { period: 'Freelancer', title: 'Seygo — Sistema de Tickets' },
  { period: 'Freelancer', title: 'Seygo — API de E-mails' },
  { period: 'Anteriormente', title: 'Logística e produção industrial' },
]

export const SKILL_GROUPS = [
  {
    title: 'Front-end',
    items: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML & CSS'],
  },
  {
    title: 'Back-end',
    items: ['Node.js', 'Express', 'Fastify', 'Prisma'],
  },
  {
    title: 'Banco & Ferramentas',
    items: ['SQLite', 'Git', 'IA', 'Figma'],
  },
]
