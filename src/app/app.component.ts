import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { AfterViewInit, ChangeDetectionStrategy, Component, OnInit, PLATFORM_ID, inject } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs';
import { DataLayerService } from './core/analytics/data-layer.service';
import { SmoothScrollService } from './core/navigation/smooth-scroll.service';
import { ThemeService } from './core/theme/theme.service';
import { FooterComponent } from './layout/footer/footer.component';
import { HeaderComponent } from './layout/header/header.component';
import { WhatsappFloatComponent } from './layout/whatsapp-float/whatsapp-float.component';

/** Tempo mínimo da tela de carregamento, para a transição não "piscar" em conexões rápidas. */
const MIN_BOOT_MS = 1100;
/** Tempo máximo esperando as fontes antes de liberar a página. */
const MAX_FONT_WAIT_MS = 2500;

const STANDALONE_ROUTES = ['/brutus-barbearia'];
const isStandalone = (url: string): boolean => STANDALONE_ROUTES.some((r) => url.split(/[?#]/)[0].startsWith(r));

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, WhatsappFloatComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
    @if (!standalonePage()) { <app-header /> }
    <main id="conteudo">
      <router-outlet />
    </main>
    @if (!standalonePage()) {
      <app-footer />
      <app-whatsapp-float />
    }
  `,
  styles: [
    `
      :host {
        display: block;
        min-height: 100vh;
      }
      main {
        display: block;
        overflow-x: clip;
      }
      .skip-link {
        position: fixed;
        left: 16px;
        top: 16px;
        z-index: 200;
        padding: 10px 16px;
        border-radius: 8px;
        background: var(--primary);
        color: var(--on-primary);
        font-weight: 600;
      }
      .skip-link:not(:focus) {
        width: 1px;
        height: 1px;
        padding: 0;
        overflow: hidden;
        clip: rect(0 0 0 0);
        white-space: nowrap;
      }
    `,
  ],
})
export class AppComponent implements OnInit, AfterViewInit {
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly dataLayer = inject(DataLayerService);
  private readonly theme = inject(ThemeService);
  private readonly smoothScroll = inject(SmoothScrollService);
  private readonly router = inject(Router);

  /** Páginas de clientes (MVPs) usam layout próprio, sem header/footer/tela de carregamento da Toniatti. */
  readonly standalonePage = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => isStandalone(e.urlAfterRedirects)),
    ),
    { initialValue: isStandalone(this.document.location.pathname) },
  );

  ngOnInit(): void {
    this.dataLayer.init(this.theme.theme());
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;
    this.smoothScroll.init();
    this.finishBoot();
  }

  /** Espera as fontes (com limite) e um tempo mínimo, então sobe a tela de carregamento. */
  private finishBoot(): void {
    const root = this.document.documentElement;
    const boot = this.document.getElementById('boot');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!boot || reduced || this.standalonePage()) {
      boot?.remove();
      root.classList.add('is-loaded');
      return;
    }

    const fontsReady = this.document.fonts?.ready ?? Promise.resolve();
    const timeout = new Promise((resolve) => setTimeout(resolve, MAX_FONT_WAIT_MS));

    Promise.race([fontsReady, timeout]).then(() => {
      const wait = Math.max(0, MIN_BOOT_MS - performance.now());
      setTimeout(() => {
        boot.classList.add('done');
        root.classList.add('is-loaded');
        setTimeout(() => boot.remove(), 1000);
      }, wait);
    });
  }
}
