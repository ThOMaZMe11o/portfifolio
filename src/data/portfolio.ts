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

/** Entrega sua no projeto e o resultado que ela trouxe. */
export type Delivery = {
  title: string
  description: string
  result: string
}

/** Uma etapa (ex.: sprint) da sua evolução no projeto. */
export type EvolutionStep = {
  stage: string
  period: string
  title: string
  description: string
  learning: string
}

/** Habilidade (hard ou soft) aplicada no projeto. */
export type AppliedSkill = {
  name: string
  usage: string
  result: string
  learning: string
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
  /** Seu papel na equipe (opcional). */
  role?: string
  /** Entregas detalhadas. Quando existe, aparece no lugar de "contributions" (opcional). */
  deliveries?: Delivery[]
  /** Linha do tempo da sua evolução (opcional). */
  evolution?: EvolutionStep[]
  /** Habilidades técnicas aplicadas no projeto (opcional). */
  hardSkills?: AppliedSkill[]
  /** Habilidades comportamentais aplicadas no projeto (opcional). */
  softSkills?: AppliedSkill[]
  /** Como você colaborou com a equipe (opcional). */
  collaboration?: string[]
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
      'Scrum em três sprints, com backlog priorizado em user stories, estimativas por planning poker e Definition of Ready/Done. As tarefas ficavam no Jira e o código seguia o Github Flow, com aprovação de pelo menos um colega prevista para cada pull request. Ao fim de cada sprint, a retrospectiva registrava o que funcionou e o que precisava melhorar.',
    technologies: ['React 19', 'TypeScript', 'Tailwind CSS', 'Java 21', 'Spring Boot', 'PostgreSQL', 'Docker'],
    contributions: [
      'Dashboard de ponta a ponta: consultas agregadas, endpoint GET /dashboard com filtro de período e cards no front com dados reais.',
      'Filtro de viagens e tela inicial de Viagens com React Router.',
      'Reorganização do backend em Gradle multi-projeto, com pastas por funcionalidade.',
    ],
    role: 'Fui um dos desenvolvedores de uma equipe de sete pessoas, que incluía Product Owner e Scrum Master. Atuei como full-stack nas três sprints: comecei pelas primeiras telas e terminei entregando funcionalidades completas, do banco de dados à interface.',
    deliveries: [
      {
        title: 'Dashboard com dados reais',
        description:
          'Criei as consultas SQL agregadas, o endpoint GET /dashboard com filtro de período e a integração com a tela em React, incluindo os estados de carregamento, erro e período sem dados.',
        result:
          'Os dados fictícios deram lugar a 11 indicadores calculados a partir das viagens importadas, como rentabilidade, custo, margem e destino mais rentável.',
      },
      {
        title: 'Tela e filtros de viagens',
        description:
          'Montei a estrutura inicial da tela, o roteamento com React Router e o endpoint com filtros combináveis por destino, status, faixa de frete e mês. Depois, levei para a tela o filtro de período do dashboard.',
        result:
          'A API cruza vários critérios em uma única consulta, e a navegação entre períodos passou a seguir o mesmo padrão nas duas telas.',
      },
      {
        title: 'Rentabilidade por tipo de veículo',
        description:
          'Desenvolvi o cálculo mensal no backend e o gráfico no dashboard, com os valores negativos em destaque e acesso restrito ao gestor.',
        result: 'O gestor compara os tipos de veículo e identifica quais tiveram rentabilidade negativa no mês.',
      },
      {
        title: 'Gestão de usuários',
        description:
          'Fiz o cadastro, a listagem e a ativação de usuários no serviço de autenticação, além da tela de administração exclusiva do gestor.',
        result:
          'O gestor administra os acessos pela própria plataforma, e usuários desativados não conseguem fazer login.',
      },
      {
        title: 'Visão da frota',
        description:
          'Criei os endpoints de listagem e resumo dos veículos e a interface com indicadores, gráficos, busca, filtro por tipo e paginação.',
        result: 'Os dados da frota ficaram reunidos em um só lugar, em um layout que também se adapta ao celular.',
      },
      {
        title: 'Organização do backend',
        description:
          'Ajustei a configuração Gradle multi-projeto e organizei as pastas dos microsserviços por funcionalidade.',
        result:
          'O código de cada funcionalidade ficou agrupado, e os microsserviços passaram a seguir uma organização comum.',
      },
    ],
    evolution: [
      {
        stage: 'Sprint 1',
        period: '07/09 – 27/09',
        title: 'Construindo a base',
        description:
          'Desenvolvi a estrutura do dashboard a partir do Figma, a tela inicial de viagens e o endpoint de filtros, e reorganizei o backend. A integração do dashboard, que estava comigo, ficou parcial: parte da tela ainda usava dados fictícios.',
        learning:
          'Uma tela pronta não é uma funcionalidade pronta. A integração precisa entrar no planejamento desde o início, em tarefas menores.',
      },
      {
        stage: 'Sprint 2',
        period: '05/10 – 25/10',
        title: 'Da pendência à entrega completa',
        description:
          'Retomei o dashboard e conectei banco, API e interface. Comecei pelas consultas e pelo contrato da API, depois integrei a tela e escrevi testes. Também corrigi a regra de custo usada na rentabilidade.',
        learning:
          'Definir o contrato da API antes da tela facilita a integração. E um indicador só é útil quando a regra de negócio por trás dele está certa.',
      },
      {
        stage: 'Sprint 3',
        period: '02/11 – 22/11',
        title: 'Mais autonomia de ponta a ponta',
        description:
          'Desenvolvi o backend e o frontend da rentabilidade por tipo de veículo, da gestão de usuários e da visão da frota. Também trabalhei no modo escuro e, na reta final, corrigi erros surgidos na integração do código.',
        learning:
          'Passei a pensar na funcionalidade inteira, incluindo permissões, validações, erros e responsividade. Também vi que integrar cedo evita o acúmulo de correções no fim da sprint.',
      },
    ],
    hardSkills: [
      {
        name: 'Java e Spring Boot',
        usage:
          'Criei endpoints REST com responsabilidades separadas em camadas, validação dos dados e respostas de erro claras. Nos filtros de viagens, usei uma Specification do Spring Data JPA para cada critério.',
        result:
          'As APIs que desenvolvi atendem às telas de dashboard, viagens, usuários e frota, e dá para criar novos filtros de viagens sem alterar os existentes.',
        learning: 'Separar responsabilidades e planejar também os cenários de erro, não só o caminho ideal.',
      },
      {
        name: 'SQL e PostgreSQL',
        usage:
          'Escrevi consultas agregadas por período, veículo e destino, tratando campos vazios, e evoluí o banco com migrations do Flyway.',
        result:
          'No dashboard, os totais vêm somados do banco, e registros sem motorista ou veículo não distorcem as contagens.',
        learning: 'Diferenciar a ausência de um dado de um zero real, porque isso muda a leitura do indicador.',
      },
      {
        name: 'React e TypeScript',
        usage:
          'Desenvolvi telas, gráficos e filtros integrados à API, com tipos que seguem as respostas do backend. O filtro de período virou um recurso compartilhado entre telas.',
        result:
          'O dashboard e a tela de viagens passaram a usar o mesmo filtro, e o dashboard se atualiza após a importação do manifesto.',
        learning: 'Reaproveitar componentes e tratar carregamento, erro e falta de dados como parte da interface.',
      },
      {
        name: 'Segurança e controle de acesso',
        usage:
          'Na gestão de usuários, usei Spring Security com o JWT do login para restringir o acesso ao gestor e BCrypt para proteger as senhas.',
        result: 'As permissões são verificadas no servidor, e a listagem de usuários não expõe senhas nem hashes.',
        learning:
          'Esconder um botão não protege uma funcionalidade: a permissão também precisa ser validada no backend.',
      },
      {
        name: 'Testes automatizados',
        usage:
          'Escrevi testes de serviços e endpoints com JUnit e Mockito, de consultas com Testcontainers e PostgreSQL, e de funções e serviços do frontend.',
        result:
          'Criei cenários de teste para cálculos, filtros, permissões e situações como campos vazios, datas inválidas e falhas de rede.',
        learning:
          'Escrever testes junto com a funcionalidade me ajuda a enxergar cenários que eu poderia deixar passar.',
      },
      {
        name: 'Git e Github Flow',
        usage:
          'Trabalhei com branches, commits padronizados e pull requests, relacionando boa parte dos commits às tarefas do Jira.',
        result:
          'O histórico mostra o que mudou e, em várias das alterações mais complexas, também o motivo das decisões.',
        learning: 'Commits bem descritos facilitam o entendimento e a manutenção do código.',
      },
    ],
    softSkills: [
      {
        name: 'Responsabilidade',
        usage:
          'Uma entrega que estava comigo ficou incompleta na sprint 1. Em vez de deixá-la de lado, reconheci que ainda era um compromisso meu com a equipe e a retomei na sprint seguinte.',
        result:
          'Cumpri o que havia assumido, e a equipe pôde encerrar a sprint 2 com essa pendência resolvida.',
        learning:
          'Ter responsabilidade não é acertar tudo de primeira. É reconhecer o que faltou, sem procurar desculpas, e ir até o fim com o que assumi.',
      },
      {
        name: 'Comunicação',
        usage:
          'Procurei não guardar só para mim o que sabia sobre o trabalho. Expliquei por escrito os motivos de várias decisões e ajudei a atualizar a documentação da equipe, pensando em quem a leria depois.',
        result:
          'Os colegas puderam consultar o que foi feito e o que se esperava das entregas, sem depender apenas de mim para ter essas informações.',
        learning:
          'Passei a me colocar no lugar de quem não acompanhou o que fiz. O que é óbvio para mim pode não ser para o outro, por isso preciso ser claro e compartilhar o contexto.',
      },
      {
        name: 'Proatividade',
        usage:
          'Procurei não esperar que tudo chegasse até mim. Além de cuidar das minhas entregas, prestei atenção ao que o projeto precisava e tomei a iniciativa de ajudar, inclusive com a documentação e com problemas que surgiam ao juntar o trabalho de todos.',
        result: 'Contribuí além das minhas próprias entregas e ajudei a equipe a seguir em frente.',
        learning:
          'Ser proativo é perceber uma necessidade e se dispor a ajudar, sem esperar que alguém peça. Essa atitude também me fez sentir mais parte do projeto.',
      },
      {
        name: 'Trabalho em equipe e colaboração',
        usage:
          'Procurei ver o projeto como um trabalho de todos, e não apenas a soma das partes de cada um. Construí uma das entregas com dois colegas e ajudei a reunir o trabalho de outros integrantes.',
        result:
          'Contribuí para que o esforço de diferentes pessoas se transformasse em uma entrega única da equipe.',
        learning:
          'O objetivo da equipe vem antes do resultado individual. Colaborar é oferecer ajuda, aceitar contribuições e valorizar o trabalho dos colegas.',
      },
    ],
    collaboration: [
      'Integrei pull requests de colegas, como os ajustes na tela de motoristas, a ocultação de valores para operadores e uma alteração no endpoint dos filtros do ranking.',
      'Corrigi erros que impediam a compilação do serviço operacional, um deles após a integração do ranking de motoristas.',
      'Trabalhei em coautoria com dois colegas para unir os uploads de manifesto e de veículos em um único modal.',
      'Reaproveitei no dashboard a regra de utilização de motoristas que já existia no projeto, para não duplicar o cálculo.',
    ],
    challenges: [
      'Importar a planilha de manifesto e transformá-la em dados consultáveis por motorista, período e operação.',
      'Calcular indicadores agregados (viagens, disponibilidade, rentabilidade) e expô-los em um endpoint com filtro de período.',
      'Corrigir a regra de custo para que o dashboard, as viagens e os motoristas usassem a mesma base no cálculo da rentabilidade.',
    ],
    results: [
      'Três sprints concluídas, cada uma com documentação e vídeo de demonstração.',
      'Dashboard funcionando com dados reais importados do manifesto.',
      'Viagens, disponibilidade e rentabilidade dos motoristas reunidas em uma única plataforma.',
      'Acesso separado por perfil, com áreas e dados exclusivos para o gestor.',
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

