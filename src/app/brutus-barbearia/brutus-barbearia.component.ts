import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  NgZone,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  ViewChild,
  ViewEncapsulation,
  inject,
  signal,
} from '@angular/core';
import { DomSanitizer, Meta } from '@angular/platform-browser';
import {
  AVALIACAO,
  COMODIDADES,
  EQUIPE,
  HORARIOS,
  HORARIO_POR_DIA,
  NEGOCIO,
  POPULARES,
  SELOS,
  SERVICOS,
  Servico,
} from './brutus.data';
import { BbCountUpDirective } from './ui/bb-count-up.directive';
import { BbEmblemComponent } from './ui/bb-emblem.component';
import { BbIconComponent } from './ui/bb-icon.component';
import { BbRevealDirective } from './ui/bb-reveal.directive';

const FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@1,500;1,700&family=Rye&display=swap';

const { lat, lng } = NEGOCIO.coords;
const MAPA_EMBED =
  `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.006}%2C${lat - 0.0035}%2C${lng + 0.006}%2C${lat + 0.0035}` +
  `&layer=mapnik&marker=${lat}%2C${lng}`;

const DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const ANEL = 'Profissão passada de pai pra filho ✦ Brutus Barbearia Portugal ✦ ';

/** Dia da semana (0 = domingo) e minutos do dia no horário de São Paulo. */
function agoraEmSaoPaulo(): { dia: number; min: number } {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  const dia = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  return { dia, min: Number(get('hour')) * 60 + Number(get('minute')) };
}

const emMin = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3));

/** Texto de aberto/fechado calculado a partir da tabela de horários (nada inventado). */
function statusAgora(): { aberto: boolean; texto: string } {
  const { dia, min } = agoraEmSaoPaulo();
  const hoje = HORARIO_POR_DIA[dia];
  if (hoje && min >= emMin(hoje.abre) && min < emMin(hoje.fecha)) {
    return { aberto: true, texto: `Aberto agora · fecha às ${hoje.fecha}` };
  }
  for (let i = 0; i < 7; i++) {
    const d = (dia + i) % 7;
    const h = HORARIO_POR_DIA[d];
    if (!h) continue;
    if (i === 0 && min < emMin(h.abre)) return { aberto: false, texto: `Fechado agora · abre hoje às ${h.abre}` };
    if (i > 0) {
      const quando = i === 1 ? 'amanhã' : DIAS[d];
      return { aberto: false, texto: `Fechado agora · abre ${quando} às ${h.abre}` };
    }
  }
  return { aberto: false, texto: 'Fechado agora' };
}

/**
 * Brutus Barbearia Portugal: proposta de redesign NÃO OFICIAL (demonstração de portfólio).
 *
 * Auto-contida: só usa Angular e os arquivos desta pasta, para poder virar outro projeto.
 * ViewEncapsulation.None com todos os estilos dentro de .bb: os sub-componentes (ícone, emblema)
 * recebem estilo da página, e nada vaza para fora dela.
 */
@Component({
  selector: 'app-brutus-barbearia',
  standalone: true,
  imports: [BbIconComponent, BbEmblemComponent, BbRevealDirective, BbCountUpDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  templateUrl: './brutus-barbearia.component.html',
  styleUrls: ['./styles/base.scss', './styles/nav.scss', './styles/hero.scss', './styles/sections.scss', './styles/sections-2.scss'],
})
export class BrutusBarbeariaComponent implements OnInit, AfterViewInit, OnDestroy {
  private readonly doc = inject(DOCUMENT);
  private readonly zone = inject(NgZone);
  private readonly meta = inject(Meta);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly n = NEGOCIO;
  readonly booksy = NEGOCIO.booksy;
  readonly av = AVALIACAO;
  readonly selos = SELOS;
  readonly comodidades = COMODIDADES;
  readonly equipe = EQUIPE;
  readonly horarios = HORARIOS;
  readonly servicos = SERVICOS;
  readonly populares = POPULARES.map((nome) => SERVICOS.find((s) => s.nome === nome)!);
  readonly mapa = inject(DomSanitizer).bypassSecurityTrustResourceUrl(MAPA_EMBED);
  readonly comoChegar = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
  readonly estrelasPct = `${(AVALIACAO.nota / 5) * 100}%`;

  readonly letras = 'BRUTUS'.split('');
  readonly anel = ANEL.split('');
  readonly anelPasso = 360 / ANEL.length;

  readonly links = [
    { id: 'servicos', label: 'Serviços' },
    { id: 'sobre', label: 'Sobre' },
    { id: 'avaliacoes', label: 'Avaliações' },
    { id: 'local', label: 'Horários' },
    { id: 'presentes', label: 'Presentes' },
  ];

  readonly status = statusAgora();
  readonly hoje = agoraEmSaoPaulo().dia;

  /** Intro: on (tela de abertura) -> out (cortina abrindo) -> off (removida). */
  readonly intro = signal<'on' | 'out' | 'off'>('off');
  readonly ready = signal(false);
  readonly menuOpen = signal(false);
  readonly scrolled = signal(false);
  readonly dock = signal(false);

  @ViewChild('progress') private progressRef?: ElementRef<HTMLElement>;
  @ViewChild('hero') private heroRef?: ElementRef<HTMLElement>;

  private reduced = false;
  private prevThemeColor: string | null = null;
  private readonly cleanups: (() => void)[] = [];

  ngOnInit(): void {
    this.meta.updateTag({ name: 'robots', content: 'noindex, nofollow' });
    if (!this.isBrowser) {
      this.ready.set(true);
      return;
    }

    this.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.carregarFontes();
    this.prevThemeColor = this.meta.getTag('name="theme-color"')?.content ?? null;
    this.meta.updateTag({ name: 'theme-color', content: '#0D0D0D' });
    window.scrollTo(0, 0);

    if (this.reduced) {
      this.ready.set(true);
      return;
    }
    this.intro.set('on');
    this.travarRolagem(true);
    const t = setTimeout(() => this.sairDaIntro(), 1900);
    this.cleanups.push(() => clearTimeout(t));
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;
    this.zone.runOutsideAngular(() => {
      const onScroll = () => this.aoRolar();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      this.cleanups.push(() => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
      });
      onScroll();
    });
  }

  ngOnDestroy(): void {
    this.cleanups.forEach((fn) => fn());
    this.travarRolagem(false);
    this.meta.removeTag('name="robots"');
    if (this.prevThemeColor) this.meta.updateTag({ name: 'theme-color', content: this.prevThemeColor });
  }

  /** Clique na tela de abertura também pula a intro. */
  sairDaIntro(): void {
    if (this.intro() !== 'on') return;
    this.intro.set('out');
    this.ready.set(true);
    this.travarRolagem(false);
    const t = setTimeout(() => this.intro.set('off'), 1100);
    this.cleanups.push(() => clearTimeout(t));
  }

  toggleMenu(): void {
    this.menuOpen.update((v) => !v);
    this.travarRolagem(this.menuOpen());
  }

  @HostListener('document:keydown.escape')
  fecharMenu(): void {
    if (!this.menuOpen()) return;
    this.menuOpen.set(false);
    this.travarRolagem(false);
  }

  /** Links internos: sem isso o <base href="/"> mandaria "#secao" para a home. */
  irPara(event: Event, id: string): void {
    event.preventDefault();
    this.fecharMenu();
    const alvo = this.doc.getElementById(id);
    if (!alvo) return;
    const header = this.doc.querySelector<HTMLElement>('.bb-head')?.offsetHeight ?? 0;
    const top = id === 'inicio' ? 0 : alvo.getBoundingClientRect().top + window.scrollY - header + 1;
    window.scrollTo({ top, behavior: this.reduced ? 'auto' : 'smooth' });
  }

  duracao(min: number): string {
    return min >= 60 ? `${min / 60} h` : `${min} min`;
  }

  iniciais(nome: string): string {
    return nome
      .split(' ')
      .map((p) => p[0])
      .slice(0, 2)
      .join('');
  }

  iconeDoServico(s: Servico): 'scissors' | 'razor' | 'comb' {
    if (s.nome === 'Barba') return 'razor';
    if (s.nome === 'Barba e Cabelo') return 'comb';
    return 'scissors';
  }

  pctAvaliacao(qtd: number): string {
    return `${(qtd / AVALIACAO.total) * 100}%`;
  }

  /** Roda fora da zona do Angular; só volta para ela quando um estado visível muda. */
  private aoRolar(): void {
    const y = window.scrollY;
    const max = this.doc.documentElement.scrollHeight - window.innerHeight;
    if (this.progressRef) this.progressRef.nativeElement.style.transform = `scaleX(${max > 0 ? y / max : 0})`;

    const hero = this.heroRef?.nativeElement;
    const heroH = hero?.offsetHeight ?? 600;
    if (hero && !this.reduced) hero.style.setProperty('--sy', String(Math.min(y, heroH)));

    const scrolled = y > 24;
    const dock = y > heroH * 0.75;
    if (scrolled !== this.scrolled() || dock !== this.dock()) {
      this.zone.run(() => {
        this.scrolled.set(scrolled);
        this.dock.set(dock);
      });
    }
  }

  private travarRolagem(on: boolean): void {
    if (!this.isBrowser) return;
    this.doc.documentElement.style.overflow = on ? 'hidden' : '';
  }

  /** Fontes da marca carregadas pela própria página, para ela não depender do index.html do portfólio. */
  private carregarFontes(): void {
    if (this.doc.getElementById('bb-fonts')) return;
    const link = this.doc.createElement('link');
    link.id = 'bb-fonts';
    link.rel = 'stylesheet';
    link.href = FONTS_HREF;
    this.doc.head.appendChild(link);
  }
}
