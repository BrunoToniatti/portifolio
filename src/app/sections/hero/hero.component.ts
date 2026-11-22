import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { DL_EVENTS } from '../../core/analytics/analytics.events';
import { DataLayerService } from '../../core/analytics/data-layer.service';
import { SectionViewDirective } from '../../core/analytics/section-view.directive';
import { NavigationStateService } from '../../core/navigation/navigation-state.service';
import { IconComponent } from '../../shared/icon/icon.component';
import { IconName } from '../../shared/icon/icons';
import { RevealDirective } from '../../shared/reveal.directive';
import { NeuralBackgroundComponent } from './neural-background.component';

interface ConsoleScenario {
  module: string;
  icon: IconName;
  question: string;
  answer: string;
  tags: string[];
}

const TYPED_WORDS = [
  'sites profissionais',
  'sistemas de gestão',
  'CRMs inteligentes',
  'ERPs completos',
  'estratégias de CRO & SEO',
  'consultoria com IA',
];

const SCENARIOS: ConsoleScenario[] = [
  {
    module: 'CRM',
    icon: 'users',
    question: 'Quais clientes têm mais chance de fechar este mês?',
    answer: 'Identifiquei 3 negociações quentes e já preparei follow-ups personalizados para enviar pelo WhatsApp.',
    tags: ['Lead scoring', 'WhatsApp', 'Follow-up'],
  },
  {
    module: 'ERP',
    icon: 'boxes',
    question: 'Vai faltar algum produto esta semana?',
    answer: 'Sim, 4 itens devem acabar em até 5 dias. Gerei uma sugestão de compra com base nas vendas recentes.',
    tags: ['Estoque', 'Previsão', 'Compras'],
  },
  {
    module: 'Site',
    icon: 'trending-up',
    question: 'Como aumentar as conversões do meu site?',
    answer: 'O formulário está longo no mobile. Sugiro um teste A/B com 3 campos e o CTA acima da dobra.',
    tags: ['CRO', 'Teste A/B', 'GA4'],
  },
];

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [IconComponent, NeuralBackgroundComponent, RevealDirective, SectionViewDirective],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroComponent implements OnInit, OnDestroy {
  private readonly nav = inject(NavigationStateService);
  private readonly dataLayer = inject(DataLayerService);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  private timers: ReturnType<typeof setTimeout>[] = [];
  private destroyed = false;

  readonly typed = signal(TYPED_WORDS[0]);

  readonly scenarioIndex = signal(0);
  readonly scenario = computed(() => SCENARIOS[this.scenarioIndex()]);
  readonly scenarios = SCENARIOS;
  /** 0 = pergunta, 1 = digitando, 2 = resposta, 3 = ações */
  readonly step = signal(3);

  ngOnInit(): void {
    if (!this.isBrowser) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    this.typeLoop(0);
    this.step.set(0);
    this.runScenario();
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.timers.forEach(clearTimeout);
  }

  go(event: Event, id: string, ctaId: string, text: string): void {
    event.preventDefault();
    this.nav.scrollTo(id);
    this.dataLayer.push(DL_EVENTS.CTA_CLICK, { cta_id: ctaId, cta_text: text, cta_location: 'hero' });
  }

  private later(fn: () => void, ms: number): void {
    if (this.destroyed) return;
    const t = setTimeout(() => {
      this.timers = this.timers.filter((x) => x !== t);
      fn();
    }, ms);
    this.timers.push(t);
  }

  /** Efeito de digitação: escreve, espera, apaga e passa para a próxima palavra. */
  private typeLoop(wordIndex: number): void {
    const word = TYPED_WORDS[wordIndex];
    let i = this.typed() === word ? word.length : 0;

    const write = () => {
      this.typed.set(word.slice(0, i));
      if (i < word.length) {
        i++;
        this.later(write, 55);
      } else {
        this.later(erase, 2200);
      }
    };

    const erase = () => {
      this.typed.set(word.slice(0, i));
      if (i > 0) {
        i--;
        this.later(erase, 28);
      } else {
        this.later(() => this.typeLoop((wordIndex + 1) % TYPED_WORDS.length), 250);
      }
    };

    i === word.length ? this.later(erase, 2200) : write();
  }

  /** Sequência do "console de IA": pergunta → digitando → resposta → ações → próximo. */
  private runScenario(): void {
    this.later(() => this.step.set(1), 900);
    this.later(() => this.step.set(2), 2300);
    this.later(() => this.step.set(3), 2900);
    this.later(() => {
      this.step.set(-1);
      this.later(() => {
        this.scenarioIndex.update((i) => (i + 1) % SCENARIOS.length);
        this.step.set(0);
        this.runScenario();
      }, 450);
    }, 7200);
  }
}
