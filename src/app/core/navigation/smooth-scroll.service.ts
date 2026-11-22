import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, NgZone, PLATFORM_ID, inject } from '@angular/core';
import Lenis from 'lenis';

/**
 * Rolagem suave da página inteira (Lenis).
 * Roda fora da zona do Angular, então não dispara change detection a cada quadro.
 * Desativada para quem prefere movimento reduzido. No toque (celular) a rolagem continua nativa.
 */
@Injectable({ providedIn: 'root' })
export class SmoothScrollService {
  private readonly zone = inject(NgZone);
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private lenis?: Lenis;

  init(): void {
    if (!this.isBrowser || this.lenis) return;
    const win = this.document.defaultView!;
    if (win.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    this.zone.runOutsideAngular(() => {
      this.lenis = new Lenis({
        lerp: 0.085,
        wheelMultiplier: 0.95,
        smoothWheel: true,
        autoRaf: true,
        anchors: false,
      });
    });
  }

  /** Rola até o elemento. Retorna false se a rolagem suave não estiver ativa. */
  scrollTo(target: HTMLElement | number, offset = 0): boolean {
    if (!this.lenis) return false;
    this.zone.runOutsideAngular(() => {
      this.lenis!.scrollTo(target, {
        offset,
        duration: 1.5,
        easing: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
      });
    });
    return true;
  }

  stop(): void {
    this.lenis?.stop();
  }

  start(): void {
    this.lenis?.start();
  }
}
