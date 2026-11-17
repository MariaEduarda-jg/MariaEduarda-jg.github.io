/**
 * Conteúdo do portfólio.
 *
 * Todo o texto e todos os links do site ficam neste arquivo, para que possam
 * ser atualizados sem mexer nos componentes.
 *
 * Links deixados como string vazia ('') não são exibidos no site — assim nunca
 * aparece um botão apontando para um endereço inexistente.
 */

export const profile = {
  name: 'Maria Eduarda de Jezus Guimarães',
  shortName: 'Maria Eduarda',
  title: 'Estudante de Engenharia de Software',
  focus: 'Inteligência Artificial e Desenvolvimento de Software',
  summary:
    'Sou estudante de Engenharia de Software na Universidade de Brasília (UnB), interessada em Inteligência Artificial, Machine Learning e desenvolvimento de soluções tecnológicas. Tenho experiência acadêmica e prática em projetos envolvendo processamento de linguagem natural, modelos de linguagem, análise de dados e desenvolvimento de aplicações. Busco aprofundar meus conhecimentos e transformar ideias em soluções funcionais.',
  interests: ['Inteligência Artificial', 'Machine Learning', 'NLP e LLMs', 'Engenharia de Software'],
};

export const links = {
  github: 'https://github.com/MariaEduarda-jg',
  // Preencha com a URL completa do seu perfil, ex.: 'https://www.linkedin.com/in/seu-usuario/'
  linkedin: '',
  // Preencha com o e-mail que deseja exibir publicamente, ex.: 'nome@exemplo.com'
  email: '',
};

export const education = [
  {
    degree: 'Bacharelado em Engenharia de Software',
    institution: 'Universidade de Brasília (UnB)',
    status: 'Em andamento',
  },
  {
    degree: 'Técnico em Informática',
    institution: 'Escola Técnica de Brasília (ETB)',
    status: 'Formação técnica',
  },
];

export const experience = [
  {
    role: 'Bolsista',
    organization: 'Projeto Glotec',
    affiliation: 'Universidade de Brasília (UnB)',
    description:
      'Atuação como bolsista no projeto Glotec, vinculado à UnB, com o desenvolvimento individual do Cidade Viva: um jogo educativo 3D voltado à educação e à aprendizagem.',
    highlights: [
      'Desenvolvimento em Unity 6 e C#, utilizando URP e WebGL.',
      'Arquitetura modular organizada em minigames independentes.',
      'Criação de ferramentas para geração e organização de cenas no editor.',
      'Uso de ferramentas de IA (Unity AI Assistant e Unity MCP) como apoio ao desenvolvimento e à programação.',
    ],
    tags: ['Unity 6', 'C#', 'URP', 'WebGL'],
    projectId: 'cidade-viva',
  },
];

/**
 * status.tone define a cor do selo: 'active' (verde) ou 'neutral' (cinza).
 * github: deixe '' enquanto o repositório não estiver público.
 */
export const projects = [
  {
    id: 'text-to-sql',
    featured: true,
    title: 'Text-to-SQL com LLMs',
    kind: 'Pesquisa e desenvolvimento · Projeto autoral',
    status: { label: 'Em desenvolvimento', tone: 'active' },
    description:
      'Projeto autoral de pesquisa e desenvolvimento voltado à conversão de linguagem natural em consultas SQL utilizando modelos de linguagem.',
    details: [
      'Treinamento e avaliação de LLMs',
      'Ajuste fino supervisionado (SFT) e GRPO',
      'Adaptação eficiente com LoRA/QLoRA',
      'Técnicas de avaliação estatística',
      'Experimentos multimodais',
    ],
    tech: ['Python', 'PyTorch', 'Transformers', 'TRL', 'PEFT', 'Hugging Face', 'Unsloth', 'vLLM'],
    // Adicione aqui o link do repositório quando ele estiver disponível.
    github: '',
  },
  {
    id: 'sentia',
    title: 'SentIA',
    kind: 'Projeto acadêmico · Equipe',
    status: { label: 'Acadêmico · em equipe', tone: 'neutral' },
    description:
      'Plataforma de análise de sentimentos de textos em português, capaz de classificar conteúdos como positivos, negativos ou neutros. Utiliza um modelo pré-treinado de NLP e permite a comparação com uma abordagem tradicional de classificação.',
    tech: ['Python', 'PyTorch', 'Transformers', 'FastAPI', 'Streamlit', 'MongoDB', 'pytest'],
    github: 'https://github.com/FGA0138-MDS-Ajax/2026.2-T03-Liskov',
  },
  {
    id: 'reviews-grafos',
    title: 'Análise de Reviews com Grafos',
    kind: 'Projeto acadêmico · Equipe',
    status: { label: 'Acadêmico · em equipe', tone: 'neutral' },
    description:
      'Investigação da utilidade de avaliações de e-commerce por meio de grafos de coocorrência de palavras, com processamento de textos, construção de grafos, análise de centralidade e identificação de comunidades.',
    tech: ['Python', 'Pandas', 'NetworkX', 'NumPy', 'Matplotlib', 'NLP'],
    github: 'https://github.com/MariaEduarda-jg/Analise-Reviews-Grafos',
  },
  {
    id: 'cidade-viva',
    title: 'Cidade Viva',
    kind: 'Glotec/UnB · Desenvolvimento individual',
    status: { label: 'Glotec/UnB · individual', tone: 'neutral' },
    description:
      'Jogo educativo 3D voltado à educação e à aprendizagem, construído com arquitetura modular, minigames e ferramentas para geração e organização de cenas. Ferramentas de IA são usadas como apoio ao processo de desenvolvimento — na programação e na integração com o Unity — e não fazem parte da experiência do jogador.',
    tech: ['Unity 6', 'C#', 'URP', 'WebGL', 'Unity AI Assistant', 'Unity MCP'],
    github: 'https://github.com/MariaEduarda-jg/Cidade-Viva',
  },
  {
    id: 'gostudy',
    title: 'GoStudy',
    kind: 'Projeto acadêmico · Equipe',
    status: { label: 'Acadêmico · em equipe', tone: 'neutral' },
    description:
      'Plataforma web para organização e compartilhamento de conteúdos acadêmicos.',
    tech: ['React', 'Django', 'PostgreSQL', 'JavaScript'],
    github: 'https://github.com/FGA0138-MDS-Ajax/2026.1-T03-Turing',
  },
];

export const skills = [
  {
    id: 'ai',
    title: 'Inteligência Artificial',
    icon: 'spark',
    highlight: true,
    items: [
      'Machine Learning',
      'NLP',
      'LLMs',
      'Engenharia de Prompt',
      'SFT',
      'GRPO',
      'LoRA/QLoRA',
      'Agentes de IA',
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks e bibliotecas',
    icon: 'layers',
    highlight: true,
    items: [
      'PyTorch',
      'Transformers',
      'TRL',
      'PEFT',
      'Hugging Face',
      'Pandas',
      'Polars',
      'FastAPI',
      'React',
      'Django',
    ],
  },
  {
    id: 'languages',
    title: 'Linguagens',
    icon: 'code',
    items: ['Python', 'Java', 'C++', 'C#', 'JavaScript', 'SQL'],
  },
  {
    id: 'databases',
    title: 'Bancos de dados',
    icon: 'database',
    items: ['MongoDB', 'PostgreSQL'],
  },
  {
    id: 'tools',
    title: 'Ferramentas',
    icon: 'tool',
    items: ['Git', 'GitHub', 'Docker', 'pytest', 'Ruff', 'GitHub Actions', 'Kaggle', 'Unity', 'Gradio'],
  },
];

export const navItems = [
  { id: 'inicio', label: 'Início' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'experiencia', label: 'Experiência' },
  { id: 'contato', label: 'Contato' },
];
