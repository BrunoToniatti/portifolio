import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, NgZone, PLATFORM_ID, inject, isDevMode } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { DL_EVENTS, DataLayerEventName, DataLayerParams, DataLayerPayload } from './analytics.events';

/**
 * Camada única de comunicação com o window.dataLayer.
 *
 * Hoje os eventos ficam apenas enfileirados no dataLayer (sem GTM/GA4).
 * Quando o Google Tag Manager for instalado, ele lerá esses eventos
 * automaticamente — nenhuma alteração de código será necessária.
 *
 * Em modo de desenvolvimento cada push também é exibido no console.
 */
@Injectable({ providedIn: 'root' })
export class DataLayerService {
  private readonly document = inject(DOCUMENT);
  private readonly zone = inject(NgZone);
  private readonly router = inject(Router);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  private readonly firedOnce = new Set<string>();
  private initialized = false;

  /** Envia um evento para o dataLayer. */
  push(event: DataLayerEventName, params: DataLayerParams = {}): void {
    if (!this.isBrowser) return;

    const win = this.document.defaultView as Window;
    win.dataLayer = win.dataLayer || [];

    const payload: DataLayerPayload = { event, ...params };
    win.dataLayer.push(payload);

    if (isDevMode()) {
      console.debug('%c[dataLayer]', 'color:#7c6cff;font-weight:bold', payload);
    }
  }

  /** Envia o evento apenas uma vez por sessão de página (ex.: section_view). */
  pushOnce(key: string, event: DataLayerEventName, params: DataLayerParams = {}): void {
    if (this.firedOnce.has(key)) return;
    this.firedOnce.add(key);
    this.push(event, params);
  }

  /** Chamado uma única vez no bootstrap da aplicação. */
  init(theme: string): void {
    if (!this.isBrowser || this.initialized) return;
    this.initialized = true;

    const win = this.document.defaultView as Window;

    this.push(DL_EVENTS.APP_READY, {
      site_name: 'Toniatti Software',
      site_language: 'pt-BR',
      theme,
      device_type: this.deviceType(win.innerWidth),
      prefers_reduced_motion: win.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false,
    });

    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        this.push(DL_EVENTS.VIRTUAL_PAGE_VIEW, {
          page_path: e.urlAfterRedirects,
          page_title: this.document.title,
          page_location: win.location.href,
        });
      });

    this.trackScrollDepth(win);
  }

  private trackScrollDepth(win: Window): void {
    const marks = [25, 50, 75, 90, 100];
    const reached = new Set<number>();

    this.zone.runOutsideAngular(() => {
      let ticking = false;

      const onScroll = () => {
        if (ticking) return;
        ticking = true;

        win.requestAnimationFrame(() => {
          ticking = false;
          const doc = this.document.documentElement;
          const max = doc.scrollHeight - win.innerHeight;
          if (max <= 0) return;

          const percent = Math.round((win.scrollY / max) * 100);
          for (const mark of marks) {
            if (percent >= mark && !reached.has(mark)) {
              reached.add(mark);
              this.push(DL_EVENTS.SCROLL_DEPTH, { percent_scrolled: mark });
            }
          }

          if (reached.size === marks.length) {
            win.removeEventListener('scroll', onScroll);
          }
        });
      };

      win.addEventListener('scroll', onScroll, { passive: true });
    });
  }

  private deviceType(width: number): 'mobile' | 'tablet' | 'desktop' {
    if (width < 768) return 'mobile';
    if (width < 1100) return 'tablet';
    return 'desktop';
  }
}
