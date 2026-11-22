/**
 * Conteúdo do site em um só lugar.
 * Para alterar textos, serviços, módulos de IA, projetos ou perguntas frequentes,
 * edite apenas este arquivo.
 */
import { IconName } from '../../shared/icon/icons';

export const CONTACT = {
  whatsappNumber: '5511916783636',
  whatsappUrl: 'https://wa.me/5511916783636',
  instagramUrl: 'https://www.instagram.com/toniatti_bruno',
  githubUrl: 'https://github.com/BrunoToniatti',
} as const;

export interface NavLink {
  id: string;
  label: string;
}

export const NAV_LINKS: NavLink[] = [
  { id: 'ia', label: 'IA' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'processo', label: 'Processo' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'faq', label: 'FAQ' },
];

/* ---------------- Serviços ---------------- */

export interface Service {
  id: string;
  icon: IconName;
  title: string;
  description: string;
  features: string[];
  aiFeature: string;
  featured?: boolean;
}

export const SERVICES: Service[] = [
  {
    id: 'site-profissional',
    icon: 'monitor',
    title: 'Sites profissionais',
    description:
      'Sites e landing pages rápidos, responsivos e pensados para converter, com a sua marca em primeiro lugar.',
    features: ['Design exclusivo e responsivo', 'Alta performance (Core Web Vitals)', 'Pronto para GA4 e GTM'],
    aiFeature: 'Assistente virtual treinado com o conteúdo da sua empresa',
    featured: true,
  },
  {
    id: 'sistema-gestao',
    icon: 'dashboard',
    title: 'Sistemas de gerenciamento',
    description: 'Plataformas sob medida para organizar processos, equipes, agendas e indicadores em um só lugar.',
    features: ['Dashboards em tempo real', 'Automação de rotinas', 'Permissões por perfil'],
    aiFeature: 'Relatórios gerados por IA em linguagem natural',
  },
  {
    id: 'cro-seo',
    icon: 'trending-up',
    title: 'Alavancagem com CRO & SEO',
    description:
      'Mais visitantes e mais conversões com dados, testes A/B, SEO técnico e otimização contínua do funil.',
    features: ['Testes A/B e análise de funil', 'SEO técnico e de conteúdo', 'Mensuração com GA4'],
    aiFeature: 'Insights de conversão e conteúdo otimizado por IA',
  },
  {
    id: 'crm',
    icon: 'users',
    title: 'Sistema de CRM',
    description: 'Gestão de clientes e vendas com pipeline visual, histórico completo e integração com WhatsApp.',
    features: ['Pipeline de vendas visual', 'Histórico unificado do cliente', 'Integração com WhatsApp e e-mail'],
    aiFeature: 'Lead scoring e sugestão do próximo passo da venda',
  },
  {
    id: 'erp',
    icon: 'boxes',
    title: 'Sistema de ERP',
    description: 'Financeiro, estoque, compras e faturamento conectados, com a visão completa da operação.',
    features: ['Financeiro e fluxo de caixa', 'Controle de estoque e compras', 'Relatórios gerenciais'],
    aiFeature: 'Previsão de demanda e de fluxo de caixa',
  },
  {
    id: 'consultoria',
    icon: 'compass',
    title: 'Consultoria completa',
    description:
      'Do diagnóstico à implantação: estratégia digital, arquitetura de sistemas e adoção de IA no seu ritmo.',
    features: ['Diagnóstico de processos', 'Roadmap de tecnologia e IA', 'Acompanhamento contínuo'],
    aiFeature: 'Mapa de oportunidades de IA para o seu negócio',
    featured: true,
  },
];

/* ---------------- IA: o diferencial ---------------- */

export interface AiModule {
  id: string;
  name: string;
  description: string;
}

export interface AiArea {
  id: string;
  label: string;
  icon: IconName;
  title: string;
  description: string;
  modules: AiModule[];
  demo: { question: string; answer: string };
}

export const AI_AREAS: AiArea[] = [
  {
    id: 'atendimento',
    label: 'Atendimento',
    icon: 'message',
    title: 'Atendimento inteligente 24/7',
    description:
      'Um assistente treinado com as informações da sua empresa responde clientes no site e no WhatsApp, qualifica pedidos e só chama a equipe quando realmente precisa.',
    modules: [
      { id: 'chat-site', name: 'Chatbot no site', description: 'Responde dúvidas com base no seu conteúdo' },
      { id: 'ia-whatsapp', name: 'IA no WhatsApp', description: 'Atendimento e triagem automáticos' },
      { id: 'triagem', name: 'Triagem de chamados', description: 'Classifica e prioriza solicitações' },
    ],
    demo: {
      question: 'Vocês atendem aos sábados?',
      answer: 'Sim! Aos sábados atendemos das 9h às 13h. Quer que eu já reserve um horário para você?',
    },
  },
  {
    id: 'vendas',
    label: 'Vendas & CRM',
    icon: 'users',
    title: 'Vendas guiadas por dados',
    description:
      'A IA analisa o histórico do seu CRM, pontua leads, sugere o próximo passo de cada negociação e escreve follow-ups personalizados.',
    modules: [
      { id: 'lead-scoring', name: 'Lead scoring', description: 'Prioriza quem tem mais chance de fechar' },
      { id: 'follow-up', name: 'Follow-up automático', description: 'Mensagens personalizadas no momento certo' },
      { id: 'resumo-negociacao', name: 'Resumo de negociações', description: 'Contexto completo em segundos' },
    ],
    demo: {
      question: 'Quais leads devo priorizar hoje?',
      answer: 'Encontrei 3 oportunidades quentes: duas pediram orçamento ontem e uma abriu a proposta 4 vezes. Quer que eu prepare os follow-ups?',
    },
  },
  {
    id: 'financeiro',
    label: 'Financeiro',
    icon: 'wallet',
    title: 'Financeiro que se antecipa',
    description:
      'Previsão de fluxo de caixa, conciliação assistida e alertas de inadimplência antes que virem problema.',
    modules: [
      { id: 'previsao-caixa', name: 'Previsão de caixa', description: 'Projeção dos próximos 30, 60 e 90 dias' },
      { id: 'conciliacao', name: 'Conciliação assistida', description: 'Cruza extratos e lançamentos' },
      { id: 'inadimplencia', name: 'Alerta de inadimplência', description: 'Avisa riscos antes do vencimento' },
    ],
    demo: {
      question: 'Como fica meu caixa nos próximos 30 dias?',
      answer: 'A projeção é positiva, mas a semana 3 pede atenção: vários pagamentos relevantes vencem juntos. Sugiro antecipar duas cobranças.',
    },
  },
  {
    id: 'operacoes',
    label: 'Estoque & ERP',
    icon: 'boxes',
    title: 'Operação eficiente no ERP',
    description:
      'Previsão de demanda, sugestão de compras e leitura automática de notas e documentos direto no seu ERP.',
    modules: [
      { id: 'previsao-demanda', name: 'Previsão de demanda', description: 'Antecipa o que vai faltar' },
      { id: 'sugestao-compras', name: 'Sugestão de compras', description: 'Pedidos no volume ideal' },
      { id: 'ocr-documentos', name: 'Leitura de documentos', description: 'Extrai dados de notas e PDFs' },
    ],
    demo: {
      question: 'O que preciso comprar esta semana?',
      answer: 'No ritmo atual de vendas, 6 itens acabam em menos de 7 dias. Já montei um rascunho de pedido para você revisar.',
    },
  },
  {
    id: 'marketing',
    label: 'Marketing & SEO',
    icon: 'trending-up',
    title: 'Marketing que aprende sozinho',
    description:
      'Conteúdo otimizado para SEO, sugestões de testes A/B e análise de funil para aumentar conversões com CRO.',
    modules: [
      { id: 'conteudo-seo', name: 'Conteúdo SEO com IA', description: 'Textos otimizados para buscas' },
      { id: 'insights-cro', name: 'Insights de CRO', description: 'Aponta onde o funil perde clientes' },
      { id: 'personalizacao', name: 'Personalização de páginas', description: 'Conteúdo certo para cada visitante' },
    ],
    demo: {
      question: 'Por que minha landing page converte pouco?',
      answer: 'A maioria dos visitantes sai antes de chegar ao formulário. Teste um CTA acima da dobra e reduza o formulário para 3 campos.',
    },
  },
  {
    id: 'gestao',
    label: 'Gestão & Dados',
    icon: 'chart',
    title: 'Decisões com os seus dados',
    description:
      'Pergunte em linguagem natural e receba relatórios, indicadores e resumos executivos sem depender de planilhas.',
    modules: [
      { id: 'relatorios-ia', name: 'Relatórios por pergunta', description: 'Pergunte e receba o relatório' },
      { id: 'resumo-executivo', name: 'Resumo executivo', description: 'O essencial da semana, toda segunda' },
      { id: 'anomalias', name: 'Detecção de anomalias', description: 'Alerta quando algo foge do padrão' },
    ],
    demo: {
      question: 'Resuma o desempenho do mês.',
      answer: 'O faturamento cresceu em relação ao mês anterior e o ticket médio ficou estável. Ponto de atenção: o custo de frete subiu.',
    },
  },
];

/* ---------------- Processo ---------------- */

export interface ProcessStep {
  icon: IconName;
  title: string;
  description: string;
}

export const PROCESS: ProcessStep[] = [
  {
    icon: 'search',
    title: 'Diagnóstico',
    description: 'Entendemos o seu negócio, os processos atuais e onde estão os gargalos e as oportunidades.',
  },
  {
    icon: 'layers',
    title: 'Estratégia',
    description: 'Definimos escopo, prioridades e quais recursos de IA geram mais resultado para você.',
  },
  {
    icon: 'code',
    title: 'Desenvolvimento',
    description: 'Construímos em ciclos curtos, com entregas frequentes para você acompanhar tudo de perto.',
  },
  {
    icon: 'sparkles',
    title: 'IA aplicada',
    description: 'Conectamos a IA aos seus dados e ao fluxo da equipe, de forma simples e segura.',
  },
  {
    icon: 'rocket',
    title: 'Evolução contínua',
    description: 'Medimos com GA4 e CRO, ajustamos e evoluímos a solução junto com o seu crescimento.',
  },
];

/* ---------------- Projetos ---------------- */

export interface Project {
  title: string;
  description: string;
  image: string;
  url: string;
  tags: string[];
}

export const PROJECTS: Project[] = [
  {
    title: 'Lais Barreto Ribeiro',
    description: 'Site profissional para especialista em estética, com serviços, tabela de preços e promoções.',
    image: 'assets/projects/lais-principal.webp',
    url: 'https://laisbarretoribeiro.com/',
    tags: ['Site profissional', 'Responsivo'],
  },
  {
    title: 'JK Beauty Estética Avançada',
    description: 'Site para salão de beleza apresentando procedimentos, valores e agendamento.',
    image: 'assets/projects/jk-beauty.webp',
    url: 'https://jkbeautyesteticaavancada.com/home',
    tags: ['Site profissional', 'SEO'],
  },
  {
    title: 'J&B Restaurante',
    description: 'Site responsivo com cardápio digital, reservas e integração com sistema interno.',
    image: 'assets/projects/restaurante.webp',
    url: 'https://jbrestaurante.netlify.app/',
    tags: ['Website', 'Integração'],
  },
  {
    title: 'J&B Lanchonete',
    description: 'PWA com menu interativo, pedidos online e chatbot integrado à API da OpenAI.',
    image: 'assets/projects/lanchonete.webp',
    url: 'https://jb-lanchonete.netlify.app/',
    tags: ['PWA', 'IA · OpenAI'],
  },
];

/* ---------------- Tecnologias ---------------- */

export const TECH_STACK: string[] = [
  'Angular',
  'TypeScript',
  'Python',
  'Django',
  'OpenAI',
  'LLMs',
  'REST APIs',
  'PWA',
  'SQL',
  'GA4',
  'Google Tag Manager',
  'Git & GitHub',
  'HTML5',
  'CSS3 / SCSS',
  'JavaScript',
  'Automação',
];

/* ---------------- FAQ ---------------- */

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ: FaqItem[] = [
  {
    question: 'Preciso entender de inteligência artificial para usar?',
    answer:
      'Não. Você só escolhe onde quer a IA trabalhando (atendimento, vendas, financeiro etc.) e nós cuidamos de toda a parte técnica. A sua equipe usa a IA dentro das telas que já conhece.',
  },
  {
    question: 'A IA funciona com o sistema que eu já tenho?',
    answer:
      'Na maioria dos casos, sim. Avaliamos o seu sistema atual no diagnóstico e integramos a IA via API. Quando não é viável, propomos o caminho com melhor custo-benefício.',
  },
  {
    question: 'Quanto tempo leva para o projeto ficar pronto?',
    answer:
      'Depende do escopo. Depois do diagnóstico você recebe um cronograma com entregas por etapas, para começar a usar partes da solução o quanto antes.',
  },
  {
    question: 'Meus dados ficam seguros?',
    answer:
      'Sim. Seguimos boas práticas de segurança e da LGPD, com controle de acesso por perfil e uso de dados limitado ao necessário para cada funcionalidade.',
  },
  {
    question: 'Vocês oferecem suporte depois da entrega?',
    answer:
      'Sim. Acompanhamos a solução em produção, fazemos ajustes e evoluímos o produto com base em dados reais de uso, CRO e feedback da sua equipe.',
  },
  {
    question: 'Como funciona o orçamento?',
    answer:
      'Você conta o que precisa pelo formulário ou WhatsApp, fazemos uma conversa rápida de diagnóstico e enviamos uma proposta com escopo, prazos e investimento, sem compromisso.',
  },
];
