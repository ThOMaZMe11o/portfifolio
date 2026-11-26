/*
 * ─────────────────────────────────────────────────────────────────────────────
 *  TODO O CONTEÚDO DO PORTFÓLIO FICA NESTE ARQUIVO.
 *
 *  Fonte: "Meu currículo.pdf" e o README do repositório API-Logistica.
 *  Para adicionar um projeto, certificado ou habilidade,
 *  basta incluir mais um item na lista correspondente — as páginas se
 *  atualizam sozinhas.
 *
 *  Arquivos (imagens, PDFs de certificados) vão na pasta /public.
 *  Ex.: public/certificados/sql.pdf  →  file: '/certificados/sql.pdf'
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type Profile = {
  name: string
  initials: string
  role: string
  course: string
  institution: string
  location: string
  summary: string
  objective: string
  interests: string[]
  /** Caminho de um PDF do currículo em /public (opcional). */
  resumeFile?: string
  /** Mostrado no rodapé — o roteiro pede atualização contínua. */
  updatedAt: string
}

export type Contact = {
  email: string
  linkedin: string
  github: string
}

export type Experience = {
  slug: string
  role: string
  company: string
  /** Sigla curta usada na capa gerada quando não há imagem. */
  short: string
  location: string
  period: string
  current?: boolean
  summary: string
  /** O que você fez: cada item vira um bloco com título e descrição. */
  activities: { title: string; description: string }[]
  results: string[]
  technologies: string[]
  links?: { label: string; href: string }[]
  /** Imagens em /public. A primeira vira a capa. */
  images: { src: string; alt: string }[]
  /** Matiz (0–360) da capa gerada automaticamente. */
  hue: number
}

export type Education = {
  course: string
  institution: string
  period: string
  status: string
}

export type Course = {
  name: string
  institution: string
  period: string
}

export type Certificate = {
  title: string
  issuer: string
  date: string
  /** Imagem ou PDF do certificado em /public (opcional). */
  file?: string
}

export type SkillGroup = {
  category: string
  items: string[]
}

export type SoftSkill = {
  name: string
  description: string
}

export type Project = {
  slug: string
  name: string
  /** Sigla curta usada na capa gerada quando não há imagem. */
  short: string
  year?: number
  context: string
  description: string
  problem: string
  solution: string
  methodology: string
  technologies: string[]
  /** O que você fez pessoalmente no projeto. */
  contributions: string[]
  challenges: string[]
  results: string[]
  repository?: string
  links?: { label: string; href: string }[]
  /** Imagens/GIFs em /public. A primeira vira a capa. */
  images: { src: string; alt: string }[]
  /** Matiz (0–360) da capa gerada automaticamente. */
  hue: number
  featured?: boolean
}

// ─── Introdução ──────────────────────────────────────────────────────────────

export const profile: Profile = {
  name: 'Thomaz Feitosa de Mello',
  initials: 'TM',
  role: 'Desenvolvedor Full-Stack',
  course: 'Desenvolvimento de Software Multiplataforma',
  institution: 'Fatec São José dos Campos',
  location: 'São José dos Campos, SP',
  summary:
    'Desenvolvedor de software com foco em sistemas full-stack. Construo plataformas escaláveis que integram backend, frontend e APIs REST, em sistemas usados em ambientes industriais, institucionais e corporativos.',
  objective: 'Busco estágio ou vaga júnior em desenvolvimento full-stack, front-end ou back-end.',
  interests: [
    'Desenvolvimento full-stack',
    'Desenvolvimento back-end',
    'Desenvolvimento front-end',
    'Design de interfaces',
    'Acessibilidade e UX',
  ],
  updatedAt: 'novembro de 2026',
}

export const contact: Contact = {
  email: 'thomazmello1912@gmail.com',
  linkedin: 'https://www.linkedin.com/in/thomazfeitosa',
  github: 'https://github.com/ThOMaZMe11o',
}

/** Totais exibidos nos números da página inicial. */
export const homeStats = {
  projects: 5,
  certificates: 13,
}

// ─── Carreira ────────────────────────────────────────────────────────────────

export const experiences: Experience[] = [
  {
    slug: 'altave',
    role: 'IA System Operation',
    company: 'ALTAVE',
    short: 'ALT',
    location: 'São José dos Campos, SP',
    period: '08/2025 – atual',
    current: true,
    summary:
      'Atuação no Centro de Controle Operacional (CCOP), desenvolvendo sistemas de monitoramento e análise preditiva e automatizando o tratamento de dados do setor.',
    activities: [
      {
        title: 'Plataforma Íris',
        description:
          'Desenvolvimento do sistema de monitoramento e análise preditiva do CCOP, com alertas em tempo real, métricas de performance, detecção automática de falhas e dashboards estratégicos para apoio à tomada de decisão.',
      },
      {
        title: 'Automação de dados',
        description: 'Automação dos processos de coleta e tratamento de dados com Python e Selenium.',
      },
      {
        title: 'Novos sistemas no CCOP',
        description: 'Implementação de novos sistemas, com foco em eficiência operacional e governança tecnológica.',
      },
    ],
    results: [
      'Mais eficiência e confiabilidade nas análises do setor com a automação da coleta e do tratamento de dados.',
      'Alertas em tempo real e dashboards estratégicos apoiando a tomada de decisão no CCOP.',
    ],
    technologies: ['Python', 'Selenium'],
    images: [],
    hue: 200,
  },
  {
    slug: 'freelance',
    role: 'Software Developer',
    company: 'Freelance',
    short: 'DEV',
    location: 'Remoto',
    period: '12/2025 – atual',
    current: true,
    summary:
      'Desenvolvedor full stack autônomo, criando sites e aplicativos sob medida para clientes de diferentes segmentos.',
    activities: [
      {
        title: 'Do requisito à entrega',
        description: 'Levantamento de requisitos com o cliente, desenvolvimento e entrega final de cada projeto.',
      },
      {
        title: 'Soluções web e mobile',
        description: 'Desenvolvimento com foco em usabilidade, performance e boas práticas de código.',
      },
      {
        title: 'Gestão de projetos',
        description: 'Vários projetos em paralelo, equilibrando prazos, orçamento e qualidade de entrega.',
      },
    ],
    results: [],
    technologies: [],
    images: [],
    hue: 40,
  },
]

// ─── Currículo ───────────────────────────────────────────────────────────────

export const education: Education[] = [
  {
    course: 'Tecnologia em Desenvolvimento de Software Multiplataforma',
    institution: 'Fatec São José dos Campos',
    period: '08/2024 – 06/2027',
    status: 'Cursando',
  },
  {
    course: 'Técnico em Desenvolvimento de Sistemas',
    institution: 'ETEC',
    period: '07/2023 – 07/2024',
    status: 'Concluído',
  },
  {
    course: 'Técnico Integrado em Administração de Empresas',
    institution: 'ETEC',
    period: '01/2020 – 12/2023',
    status: 'Concluído',
  },
]

export const courses: Course[] = [
  { name: 'Web Designer e Front-End', institution: 'Senai São Paulo', period: '02/2023 – 08/2023' },
]

export const certificates: Certificate[] = [
  { title: 'Acessibilidade em UX: tornando interfaces acessíveis', issuer: 'Alura', date: '08/2025' },
  { title: 'Desenvolvimento Android JAVA: aprenda a criar 15 apps', issuer: 'Udemy', date: '03/2024' },
  { title: 'SQL para Análise de Dados: do básico ao avançado', issuer: 'Udemy', date: '08/2023' },
]

export const languages = [
  { name: 'Português', level: 'Nativo' },
  { name: 'Inglês', level: 'Intermediário' },
]

// ─── Habilidades ─────────────────────────────────────────────────────────────

export const hardSkills: SkillGroup[] = [
  { category: 'Linguagens de programação', items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'SQL'] },
  { category: 'Frameworks e bibliotecas', items: ['Next.js', 'React', 'Node.js', 'Spring Boot', 'Tailwind CSS', 'Hono'] },
  { category: 'Banco de dados', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Supabase'] },
  {
    category: 'Ferramentas e plataformas',
    items: ['Docker', 'Git', 'GitHub', 'Figma', 'Selenium', 'Cloudflare Workers', 'Stripe', 'Jira'],
  },
]

export const softSkills: SoftSkill[] = [
  {
    name: 'Trabalho em equipe',
    description: 'Projetos em equipe com Scrum, code review e Github Flow na Fatec, e produto construído em dupla.',
  },
  {
    name: 'Organização',
    description: 'Gestão de vários projetos freelance em paralelo, equilibrando prazos, orçamento e qualidade.',
  },
  {
    name: 'Resolução de problemas',
    description: 'Automação da coleta de dados no CCOP e soluções para reduzir custo e falhas em sistemas com IA.',
  },
  {
    name: 'Comunicação',
    description: 'Levantamento de requisitos direto com clientes, do primeiro contato à entrega final.',
  },
]

// ─── Projetos ────────────────────────────────────────────────────────────────

export const projects: Project[] = [
  {
    slug: 'motoristas-agregados',
    name: 'Plataforma de Controle de Motoristas Agregados',
    short: 'LOG',
    year: 2026,
    context: 'Projeto integrador Fatec · Parceiro Newe Log',
    description:
      'Plataforma em microsserviços que consolida viagens, disponibilidade e rentabilidade dos motoristas agregados de uma transportadora.',
    problem:
      'A transportadora não tinha visão consolidada dos motoristas agregados: não relacionava viagens realizadas, disponibilidade e rentabilidade, o que impedia direcionar melhor as viagens e evitar a ociosidade da frota.',
    solution:
      'Sistema que importa a planilha de manifesto da transportadora e mostra em uma tela as viagens por motorista, quem está disponível e o retorno financeiro de cada operação.',
    methodology:
      'Scrum em três sprints, com backlog priorizado em user stories, estimativas por planning poker, Definition of Ready/Done, Github Flow e pull requests revisados pela equipe no Jira.',
    technologies: ['React 19', 'TypeScript', 'Tailwind CSS', 'Java 21', 'Spring Boot', 'PostgreSQL', 'Docker'],
    contributions: [
      'Dashboard de ponta a ponta: consultas agregadas, endpoint GET /dashboard com filtro de período e cards no front com dados reais.',
      'Filtro de viagens e tela inicial de Viagens com React Router.',
      'Reorganização do backend em Gradle multi-projeto, com pastas por funcionalidade.',
    ],
    challenges: [
      'Importar a planilha de manifesto e transformá-la em dados consultáveis por motorista, período e operação.',
      'Calcular indicadores agregados (viagens, disponibilidade, rentabilidade) e expô-los em um endpoint com filtro de período.',
    ],
    results: [
      'Três sprints concluídas, cada uma com documentação e vídeo de demonstração.',
      'Dashboard funcionando com dados reais importados do manifesto.',
    ],
    repository: 'https://github.com/OmniDevsOficial/API-Logistica',
    links: [{ label: 'Vídeo da sprint 3', href: 'https://www.youtube.com/watch?v=ub_1o-uZBoA' }],
    images: [
      { src: '/login.png', alt: 'Tela de login da plataforma Newe Logística Integrada' },
      { src: '/dashboard.png', alt: 'Dashboard com rentabilidade, viagens, disponibilidade e utilização da frota' },
    ],
    hue: 18,
    featured: true,
  },
  {
    slug: 'vitrine-inteligente',
    name: 'Vitrine Inteligente',
    short: 'VTR',
    context: 'Micro-SaaS · Projeto em dupla',
    description: 'Micro-SaaS que transforma fotos simples de peças em fotos de vitrine profissionais geradas por IA.',
    problem:
      'Lojistas precisam de fotos de produto com aparência profissional, mas produzir cenário, iluminação e legenda para cada peça é caro e demorado.',
    solution:
      'O lojista envia fotos da peça, escolhe cenário, iluminação e ângulo, e a IA (Google Gemini) devolve uma foto de vitrine profissional com legenda em português. Monetização por assinatura mensal e pacotes de crédito avulsos via Stripe.',
    methodology:
      'Desenvolvimento em dupla, com frontend em React e backend serverless (Hono em Cloudflare Workers) integrado ao Supabase.',
    technologies: ['React 19', 'TypeScript', 'Node.js', 'Hono', 'Cloudflare Workers', 'Supabase', 'Google Gemini', 'Stripe'],
    contributions: [
      'Construí praticamente o produto inteiro (44 dos 46 commits): geração e edição de imagem, checkouts e backend serverless.',
      'Webhook do Stripe com verificação de assinatura.',
    ],
    challenges: [
      'Não cobrar por gerações que falham: sistema de créditos com débito atômico antes da chamada de IA e estorno automático em caso de falha.',
      'Reduzir o custo por geração: compressão das imagens no próprio navegador (768px, JPEG 0.75) antes do envio.',
    ],
    results: [
      'Produto lançado com cobrança recorrente e pacotes de crédito funcionando via Stripe.',
      'Projeto descontinuado: banco de dados desativado e site mantido no ar como página do produto.',
    ],
    links: [{ label: 'vitrineinteligente.com', href: 'https://vitrineinteligente.com' }],
    images: [{ src: '/loginvitrine.png', alt: 'Tela de login da Vitrine Inteligente' }],
    hue: 268,
    featured: true,
  },
]

