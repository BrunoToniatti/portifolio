/**
 * Conteúdo da Brutus Barbearia (MVP de apresentação).
 * Tudo aqui é PLACEHOLDER: trocar pelos dados reais do cliente antes de publicar.
 */
export const BRUTUS = {
  name: 'Brutus',
  fullName: 'Brutus Barbearia',
  tagline: 'Corte clássico. Barba de respeito.',
  heroText:
    'Barbearia de bairro com atendimento sem pressa, toalha quente e navalha afiada. Agende pelo WhatsApp em menos de um minuto.',
  /** Somente dígitos, com DDI+DDD. Exemplo fictício. */
  whatsapp: '5500000000000',
  phoneLabel: '(00) 00000-0000',
  address: 'Rua Exemplo, 123 - Centro',
  city: 'Sua Cidade - UF',
  instagram: '@brutusbarbearia',
  stats: [
    { value: '8+', label: 'anos de casa' },
    { value: '12 mil', label: 'cortes feitos' },
    { value: '4,9', label: 'nota dos clientes' },
  ],
  services: [
    { id: 'corte', name: 'Corte', desc: 'Tesoura ou máquina, finalizado com pomada.', price: 50, time: '40 min' },
    { id: 'barba', name: 'Barba', desc: 'Toalha quente, navalha e hidratação.', price: 40, time: '30 min' },
    { id: 'combo', name: 'Corte + Barba', desc: 'O combo completo, com desconto.', price: 80, time: '1 h 10', featured: true },
    { id: 'sobrancelha', name: 'Sobrancelha', desc: 'Limpeza na navalha, sem exagero.', price: 15, time: '10 min' },
    { id: 'pigmentacao', name: 'Pigmentação', desc: 'Disfarça falhas na barba ou no cabelo.', price: 45, time: '30 min' },
    { id: 'infantil', name: 'Corte infantil', desc: 'Até 10 anos, com paciência de sobra.', price: 40, time: '30 min' },
  ],
  about: {
    title: 'Aqui o tempo anda mais devagar',
    paragraphs: [
      'A Brutus nasceu da vontade de ter um lugar onde o homem pudesse cuidar do visual sem fila de espera e sem correria.',
      'Trabalhamos com horário marcado, produtos de qualidade e barbeiros que ouvem o que você quer antes de ligar a máquina.',
    ],
    points: ['Horário marcado, sem fila', 'Toalha quente e navalha em toda barba', 'Cerveja gelada e café de cortesia'],
  },
  barbers: [
    { name: 'Rafael "Brutus"', role: 'Fundador e barbeiro', spec: 'Barba e degradê navalhado' },
    { name: 'Thiago', role: 'Barbeiro', spec: 'Cortes clássicos e tesoura' },
    { name: 'Caio', role: 'Barbeiro', spec: 'Degradê e pigmentação' },
  ],
  gallery: ['Degradê navalhado', 'Barba desenhada', 'Corte clássico', 'Pigmentação', 'Social moderno', 'Platinado'],
  reviews: [
    { name: 'Marcos A.', text: 'Melhor barba que já fiz. Ambiente tranquilo e o horário é respeitado.' },
    { name: 'Lucas P.', text: 'Levo meu filho também. Todo mundo sai satisfeito, atendimento nota 10.' },
    { name: 'André S.', text: 'Corte impecável e preço justo. Virei cliente fixo na primeira visita.' },
  ],
  hours: [
    { day: 'Segunda a sexta', time: '09h às 20h' },
    { day: 'Sábado', time: '09h às 18h' },
    { day: 'Domingo', time: 'Fechado' },
  ],
};

export type BrutusService = (typeof BRUTUS.services)[number];
