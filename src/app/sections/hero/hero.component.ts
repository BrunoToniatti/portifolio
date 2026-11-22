import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, PLATFORM_ID, inject, signal } from '@angular/core';
import { DL_EVENTS } from '../../core/analytics/analytics.events';
import { DataLayerService } from '../../core/analytics/data-layer.service';
import { SectionViewDirective } from '../../core/analytics/section-view.directive';
import { NavigationStateService } from '../../core/navigation/navigation-state.service';
import { IconComponent } from '../../shared/icon/icon.component';
import { MagneticDirective } from '../../shared/magnetic.directive';
import { ParallaxDirective } from '../../shared/parallax.directive';

/** Trecho de código: [classe de cor, texto]. '' = texto normal. */
type Token = [string, string];

interface CodeLine {
  tokens: Token[];
  chars: number;
  delay: number;
  duration: number;
}

interface TerminalLine {
  kind: 'cmd' | 'ok';
  text: string;
  delay: number;
  chars: number;
}

const CHAR_MS = 17;
const LINE_PAUSE_MS = 110;
const START_MS = 450;

const SOURCE: Token[][] = [
  [['kw', 'import'], ['', ' { '], ['fn', 'Sistema'], ['', ' } '], ['kw', 'from'], ['str', " '@toniatti/core'"], ['', ';']],
  [],
  [['kw', 'const'], ['', ' projeto = '], ['kw', 'new'], ['fn', ' Sistema'], ['', '({']],
  [['prop', '  cliente'], ['', ': '], ['str', "'Sua Empresa'"], ['', ',']],
  [['prop', '  modulos'], ['', ': ['], ['str', "'Site'"], ['', ', '], ['str', "'CRM'"], ['', ', '], ['str', "'ERP'"], ['', '],']],
  [['prop', '  automacoes'], ['', ': {']],
  [['prop', '    chat'], ['', ': '], ['kw', 'true'], ['', ','], ['com', '  // atendimento com IA']],
  [['prop', '    relatorios'], ['', ': '], ['str', "'semanal'"], ['', ','], ['com', '  // gerados com IA']],
  [['', '  },']],
  [['', '});']],
  [],
  [['kw', 'await'], ['', ' projeto.'], ['fn', 'publicar'], ['', '();']],
];

function buildCode(): { lines: CodeLine[]; end: number } {
  let t = START_MS;
  const lines = SOURCE.map((tokens) => {
    const chars = tokens.reduce((n, [, text]) => n + text.length, 0);
    const duration = Math.max(chars * CHAR_MS, 1);
    const line: CodeLine = { tokens, chars: Math.max(chars, 1), delay: t, duration };
    t += duration + LINE_PAUSE_MS;
    return line;
  });
  return { lines, end: t };
}

function buildTerminal(start: number): TerminalLine[] {
  const raw: Array<Pick<TerminalLine, 'kind' | 'text'>> = [
    { kind: 'cmd', text: 'npm run build' },
    { kind: 'ok', text: 'build concluído, 0 erros' },
    { kind: 'cmd', text: 'npm run deploy' },
    { kind: 'ok', text: 'publicado em produção' },
  ];
  let t = start + 300;
  return raw.map((l) => {
    const line = { ...l, delay: t, chars: l.text.length };
    t += l.kind === 'cmd' ? l.text.length * 30 + 350 : 650;
    return line;
  });
}

const CODE = buildCode();
const TERMINAL = buildTerminal(CODE.end);
const CYCLE_MS = TERMINAL[TERMINAL.length - 1].delay + 4500;

const TYPED_WORDS = [
  'sites profissionais',
  'sistemas de gestão',
  'CRMs sob medida',
  'ERPs completos',
  'estratégias de CRO & SEO',
];

const TITLE: Array<{ text: string; accent?: boolean }> = [
  { text: 'Desenvolvemos' },
  { text: 'o' },
  { text: 'software', accent: true },
  { text: 'que' },
  { text: 'o' },
  { text: 'seu' },
  { text: 'negócio' },
  { text: 'precisa.' },
];

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [IconComponent, MagneticDirective, ParallaxDirective, SectionViewDirective],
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

  readonly title = TITLE.map((w, i) => ({ ...w, delay: 150 + i * 70 }));
  readonly code = CODE.lines;
  readonly terminal = TERMINAL;
  readonly lastLine = CODE.lines.length - 1;

  /** Muda a cada ciclo para recriar o editor e reiniciar as animações em CSS. */
  readonly cycle = signal(0);
  readonly typed = signal(TYPED_WORDS[0]);

  ngOnInit(): void {
    if (!this.isBrowser) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Espera a tela de carregamento sair antes de começar a digitar.
    this.later(() => this.typeLoop(0), 2600);
    this.scheduleCycle(CYCLE_MS + 1200);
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

  private scheduleCycle(ms: number): void {
    this.later(() => {
      this.cycle.update((c) => c + 1);
      this.scheduleCycle(CYCLE_MS);
    }, ms);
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
    let i = word.length;

    const erase = () => {
      this.typed.set(word.slice(0, i));
      if (i > 0) {
        i--;
        this.later(erase, 28);
      } else {
        const next = (wordIndex + 1) % TYPED_WORDS.length;
        this.later(() => this.write(next), 250);
      }
    };

    this.later(erase, 1800);
  }

  private write(wordIndex: number): void {
    const word = TYPED_WORDS[wordIndex];
    let i = 0;
    const step = () => {
      this.typed.set(word.slice(0, i));
      if (i < word.length) {
        i++;
        this.later(step, 55);
      } else {
        this.typeLoop(wordIndex);
      }
    };
    step();
  }
}
