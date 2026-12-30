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
    summary: 'E-commerce full stack com catálogo, autenticação, carrinho, pedidos e gerenciamento administrativo. Login para acesso: (cliente@teste.com | cliente123), (admin@teste.com | admin123)',
    challenge: 'Desenvolver um e-commerce completo, integrando experiência de compra, gerenciamento de pedidos e operações administrativas em uma única aplicação.',
    solution: 'Back-end próprio com Fastify, Prisma e TypeScript, implementando autenticação, controle de acesso, carrinho transacional, checkout e gerenciamento de pedidos.',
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
    challenge: 'Estruturar uma plataforma de atendimento que permitisse aos usuários registrar solicitações e acompanhar a comunicação com a equipe responsável.',
    solution: 'Desenvolvimento de uma aplicação integrada com React e Node.js, incluindo gerenciamento de chamados, controle de status, histórico de mensagens e chat entre usuários e suporte.',
    tech: ['React', 'TypeScript', 'Tailwind', 'Node.js', 'Express', 'SQLite'],
  },
  {
    id: 'interface-api-emails',
    number: '03',
    category: 'front-end',
    title: 'Interface de API de E-mails',
    summary:
      'Interface desenvolvida como freelancer para a Seygo, com cadastro de templates de e-mail e configuração de rotinas de envio automático e recorrente aos destinatários definidos.',
    challenge: 'Criar uma interface para administrar templates de e-mail e configurar o envio de mensagens automáticas e recorrentes.',
    solution: 'Desenvolvimento de uma interface em React e TypeScript, integrada à API existente, com gerenciamento de templates, formulários de configuração e agendamento de rotinas de envio.',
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
  {
    id: 'lifestyle-barbershop',
    number: '04',
    category: 'front-end',
    title: 'Barbearia Lifestyle',
    summary: 'Landing page desenvolvida para a Barbearia Lifestyle com foco em otimizar o atendimento e reduzir a perda de clientes por falta de informação.',
    challenge: 'Clientes iam presencialmente sem agendamento para consultar horários ou encontravam a barbearia fechada, gerando atrito e perda de vendas.',
    solution: 'Site responsivo reunindo tabela de preços, localização, dias e horários de funcionamento, além de botão integrado ao WhatsApp dos barbeiros com mensagem automática de agendamento.',
    tech: ['React', 'Tailwind CSS'],
    demo: 'https://lifestyle-barbershop-site.anderfilhopaulo.workers.dev/',
    github: 'https://github.com/andypaulo/lifestyle-barbershop-site',
    image: '/images/lifestyle-barbershop/01_homepage.png',
    images: [
      {
        src: '/images/lifestyle-barbershop/01_homepage.png',
        alt: 'Tela Homepage Início',
      },
      {
        src: '/images/lifestyle-barbershop/02_servicos.png',
        alt: 'Tela de Serviços',
      },
      {
        src: '/images/lifestyle-barbershop/03_equip.png',
        alt: 'Tela "Nossa Equipe" ',
      },
      {
        src: '/images/lifestyle-barbershop/04_atendimento.png',
        alt: 'Horário de Funcionamento',
      },
      {
        src: '/images/lifestyle-barbershop/05_tabela.png',
        alt: 'Tabela de Preços',
      },
      {
        src: '/images/lifestyle-barbershop/06_contatoagenda.png',
        alt: 'Tela de Contatos, botões de agendamento',
      },
      {
        src: '/images/lifestyle-barbershop/07_loc.png',
        alt: 'Endereço e localização',
      },
    ]
  },
    {
    id: 'atlas',
    number: '05',
    category: 'front-end',
    title: 'Atlas Geográfico',
    summary: 'Atlas interativo do Brasil que transforma o estudo de geografia em exploração, com mapa animado e informações e curiosidades sobre os 26 estados e o Distrito Federal.',
    challenge: 'Levar para a web a experiência de folhear um atlas na escola, apresentando muita informação de forma visual e fluida, sem poluir a interface.',
    solution: 'Mapa navegável com zoom, filtro por região e busca por estado ou capital. Cada estado abre um painel com bandeira, capital, população, área, densidade, gentílico, curiosidades e notas culturais, com animações que respeitam a preferência por movimento reduzido.',
    tech: ['Typescript', 'React Native Web', 'Expo', 'Reanimated', 'D3-geo', 'TopoJSON', 'Zustand', 'Cloudflare Workers'],
    demo: 'https://worldatlas.anderfilhopaulo.workers.dev/',
    github: 'https://github.com/andypaulo/ATLAS',
    image: '/images/atlas/01-entry.png',
    images: [
      {
        src: '/images/atlas/01-entry.png',
        alt: 'Atlas',
      },
      {
        src: '/images/atlas/02-statehover.png',
        alt: 'Mouse passando por algum Estado',
      },
      {
        src: '/images/atlas/03-stateselected.png',
        alt: 'Clique em um Estado ',
      },
      {
        src: '/images/atlas/04-continent.png',
        alt: 'Visão Continental',
      },
      {
        src: '/images/atlas/05-search.png',
        alt: 'Barra de Pesquisa',
      },
      {
        src: '/images/atlas/06-stateslight.png',
        alt: 'Visão de dentro do País em Modo Claro',
      },
      {
        src: '/images/atlas/07-continentlight.png',
        alt: 'Visão Continental em Modo Claro',
      },
    ]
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
    items: ['Node.js', 'Express', 'Fastify'],
  },
  {
    title: 'Banco & Ferramentas',
    items: ['SQLite', 'Prisma', 'Git', 'IA', 'Figma'],
  },
]
