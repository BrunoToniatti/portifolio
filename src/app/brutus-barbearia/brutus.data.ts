/**
 * Dados da Brutus Barbearia Portugal.
 *
 * Fonte: página pública da barbearia no Booksy, coletada em 12/12/2026.
 * Proposta de redesign NÃO OFICIAL. Não inventar nada além do que está aqui:
 * nada de depoimentos, números, fotos ou serviços extras.
 * Confirmar preços e horários com a barbearia antes de qualquer uso real.
 */

export const BOOKSY_URL =
  'https://booksy.com/pt-br/132598_brutus-barbearia-portugal_barbearias_1039031_santo-andre';

export const NEGOCIO = {
  nome: 'Brutus Barbearia Portugal',
  slogan: 'Profissão passada de pai pra filho',
  endereco: {
    rua: 'Avenida Portugal, 1545',
    cep: '09041-321',
    cidade: 'Santo André',
    uf: 'SP',
  },
  coords: { lat: -23.6683099984128, lng: -46.5372 },
  instagram: 'https://www.instagram.com/brutusbarbearia/',
  facebook: 'https://www.facebook.com/brutusbarbearia/',
  booksy: BOOKSY_URL,
  coletadoEm: '12/12/2026',
  credito: 'Bruno Ferrari Toniatti',
} as const;

export const AVALIACAO = {
  nota: 4.8,
  total: 212,
  distribuicao: [
    { estrelas: 5, qtd: 200 },
    { estrelas: 4, qtd: 1 },
    { estrelas: 3, qtd: 1 },
    { estrelas: 2, qtd: 1 },
    { estrelas: 1, qtd: 9 },
  ],
  /** Único depoimento com texto disponível. Texto mantido como o cliente escreveu. */
  depoimento: {
    texto: 'Atendimento diferenciado parabéns',
    autor: 'Emerson',
    detalhe: 'Cliente confirmado',
    data: '06/12/2026',
  },
  /** Avaliações recentes só com nota 5★, sem texto. */
  recentesSoNota: ['Cesar', 'Fernanda', 'Lincoln', 'Fabio', 'Alex', 'Henrique', 'André'],
} as const;

export const SELOS = ['Recomendado pelo Booksy', 'Destaque', 'Empreendedor'] as const;

export type BbIconName =
  | 'scissors' | 'razor' | 'comb' | 'star' | 'pin' | 'clock' | 'instagram' | 'facebook'
  | 'gift' | 'layers' | 'parking' | 'card' | 'paw' | 'wifi' | 'arrow-right' | 'navigation'
  | 'award' | 'calendar';

export const COMODIDADES: { icone: BbIconName; nome: string }[] = [
  { icone: 'parking', nome: 'Estacionamento' },
  { icone: 'card', nome: 'Aceita cartão de crédito' },
  { icone: 'paw', nome: 'Entrada de pets permitida' },
  { icone: 'wifi', nome: 'Wi-Fi' },
];

export interface Servico {
  nome: string;
  preco: number;
  duracaoMin: number;
  popular?: boolean;
  aPartirDe?: boolean;
}

export const SERVICOS: Servico[] = [
  { nome: 'Corte de Cabelo', preco: 65, duracaoMin: 30, popular: true },
  { nome: 'Barba', preco: 60, duracaoMin: 30, popular: true },
  { nome: 'Barba e Cabelo', preco: 110, duracaoMin: 60, popular: true },
  { nome: 'Barba e Depilação de Nariz', preco: 80, duracaoMin: 30 },
  { nome: 'Selagem Capilar (Botox)', preco: 120, aPartirDe: true, duracaoMin: 30 },
  { nome: 'Limpeza de Pele', preco: 100, duracaoMin: 45 },
  { nome: 'Hidratação de Cabelo com Ozônio', preco: 65, aPartirDe: true, duracaoMin: 30 },
  { nome: 'Depilação de Nariz e Orelhas', preco: 50, duracaoMin: 30 },
  { nome: 'Depilação de Nariz', preco: 30, duracaoMin: 15 },
  { nome: 'Sobrancelha', preco: 25, duracaoMin: 15 },
  { nome: 'Pezinho', preco: 25, duracaoMin: 15 },
];

/** Ordem de destaque dos mais populares, como no Booksy. */
export const POPULARES = ['Corte de Cabelo', 'Barba e Cabelo', 'Barba'];

export const EQUIPE = ['Jhonatan', 'Guilherme Scarlate', 'Gilmar'] as const;

/** Horário por dia da semana (0 = domingo). null = fechado. */
export const HORARIO_POR_DIA: ({ abre: string; fecha: string } | null)[] = [
  null,
  { abre: '09:30', fecha: '21:00' },
  { abre: '09:00', fecha: '21:00' },
  { abre: '09:00', fecha: '21:00' },
  { abre: '09:00', fecha: '21:00' },
  { abre: '09:00', fecha: '21:00' },
  { abre: '09:00', fecha: '21:00' },
];

/** Horário agrupado para exibir. */
export const HORARIOS = [
  { label: 'Segunda', dias: [1], texto: '09:30 – 21:00' },
  { label: 'Terça a sábado', dias: [2, 3, 4, 5, 6], texto: '09:00 – 21:00' },
  { label: 'Domingo', dias: [0], texto: 'Fechado' },
];
