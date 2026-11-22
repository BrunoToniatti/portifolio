/**
 * Conteúdo do site em um só lugar.
 * Para alterar textos, serviços, automações com IA, projetos ou perguntas frequentes,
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
  { id: 'servicos', label: 'Serviços' },
  { id: 'automacao', label: 'Automação' },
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
  /** Exemplo concreto de onde a IA ajuda (opcional no projeto). */
  aiHelp: string;
}

export const SERVICES: Service[] = [
  {
    id: 'site-profissional',
    icon: 'monitor',
    title: 'Sites profissionais',
    description:
      'Sites e landing pages rápidos, responsivos e pensados para converter, com a sua marca em primeiro lugar.',
    features: ['Design exclusivo e responsivo', 'Alta performance (Core Web Vitals)', 'Pronto para GA4 e GTM'],
    aiHelp: 'Chat automatizado para atender visitantes',
  },
  {
    id: 'sistema-gestao',
    icon: 'dashboard',
    title: 'Sistemas de gerenciamento',
    description: 'Plataformas sob medida para organizar processos, equipes, agendas e indicadores em um só lugar.',
    features: ['Dashboards em tempo real', 'Automação de rotinas', 'Permissões por perfil'],
    aiHelp: 'Relatórios gerados automaticamente',
  },
  {
    id: 'cro-seo',
    icon: 'trending-up',
    title: 'Alavancagem com CRO & SEO',
    description:
      'Mais visitantes e mais conversões com dados, testes A/B, SEO técnico e otimização contínua do funil.',
    features: ['Testes A/B e análise de funil', 'SEO técnico e de conteúdo', 'Mensuração com GA4'],
    aiHelp: 'Relatórios de desempenho automáticos',
  },
  {
    id: 'crm',
    icon: 'users',
    title: 'Sistema de CRM',
    description: 'Gestão de clientes e vendas com pipeline visual, histórico completo e integração com WhatsApp.',
    features: ['Pipeline de vendas visual', 'Histórico unificado do cliente', 'Integração com WhatsApp e e-mail'],
    aiHelp: 'Chat automatizado no WhatsApp',
  },
  {
    id: 'erp',
    icon: 'boxes',
    title: 'Sistema de ERP',
    description: 'Financeiro, estoque, compras e faturamento conectados, com a visão completa da operação.',
    features: ['Financeiro e fluxo de caixa', 'Controle de estoque e compras', 'Relatórios gerenciais'],
    aiHelp: 'Relatórios financeiros e de estoque automáticos',
  },
  {
    id: 'consultoria',
    icon: 'compass',
    title: 'Consultoria completa',
    description:
      'Do diagnóstico à implantação: estratégia digital, arquitetura de sistemas e escolha das ferramentas certas.',
    features: ['Diagnóstico de processos', 'Arquitetura e roadmap técnico', 'Acompanhamento contínuo'],
    aiHelp: 'Onde a automação realmente economiza tempo',
  },
];

/* ---------------- Automação com IA (recurso de apoio) ---------------- */

export interface AiFeature {
  id: string;
  icon: IconName;
  title: string;
  description: string;
  points: string[];
}

export const AI_FEATURES: AiFeature[] = [
  {
    id: 'chat-automatizado',
    icon: 'message',
    title: 'Chat automatizado',
    description:
      'Atendimento no site e no WhatsApp que responde as dúvidas frequentes com base nas informações da sua empresa e passa a conversa para a equipe quando precisa.',
    points: ['Responde 24 horas por dia', 'Usa os dados da sua empresa', 'Transfere para um atendente'],
  },
  {
    id: 'relatorios-automaticos',
    icon: 'file',
    title: 'Relatórios automáticos',
    description:
      'Relatórios e resumos gerados a partir dos dados do seu sistema, entregues no painel ou por e-mail, sem precisar montar planilhas.',
    points: ['Resumos diários ou semanais', 'Vendas, financeiro e estoque', 'Enviados por e-mail ou no painel'],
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
    title: 'Planejamento',
    description: 'Definimos escopo, prioridades, tecnologia e um cronograma com entregas por etapas.',
  },
  {
    icon: 'code',
    title: 'Desenvolvimento',
    description: 'Construímos em ciclos curtos, com entregas frequentes para você acompanhar tudo de perto.',
  },
  {
    icon: 'check',
    title: 'Testes e publicação',
    description: 'Testamos cada funcionalidade, publicamos em produção e treinamos a sua equipe.',
  },
  {
    icon: 'refresh',
    title: 'Suporte e evolução',
    description: 'Acompanhamos a solução, medimos com GA4 e CRO e evoluímos junto com o seu negócio.',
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
    tags: ['PWA', 'Chat com OpenAI'],
  },
];

/* ---------------- Tecnologias ---------------- */

export const TECH_STACK: string[] = [
  'Angular',
  'TypeScript',
  'Python',
  'Django',
  'REST APIs',
  'PWA',
  'SQL',
  'GA4',
  'Google Tag Manager',
  'Git & GitHub',
  'HTML5',
  'CSS3 / SCSS',
  'JavaScript',
  'OpenAI API',
];

/* ---------------- FAQ ---------------- */

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ: FaqItem[] = [
  {
    question: 'Como a inteligência artificial é usada nos projetos?',
    answer:
      'Como ferramenta de apoio, em tarefas específicas: chat automatizado para atender clientes e geração automática de relatórios a partir dos dados do sistema. O sistema é desenvolvido sob medida, e a IA só entra onde você quiser.',
  },
  {
    question: 'Dá para adicionar chat ou relatórios automáticos no sistema que eu já tenho?',
    answer:
      'Na maioria dos casos, sim. Avaliamos o seu sistema atual no diagnóstico e fazemos a integração via API. Quando não é viável, propomos o caminho com melhor custo-benefício.',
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
