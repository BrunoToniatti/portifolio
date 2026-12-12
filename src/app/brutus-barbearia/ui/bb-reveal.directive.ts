import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Directive, ElementRef, NgZone, OnDestroy, PLATFORM_ID, inject } from '@angular/core';

/**
 * Animação de entrada ao rolar.
 * Marca o elemento com .bb-rv e adiciona .bb-in quando ele entra na tela (uma vez só).
 * O atraso vem da variável CSS --d no próprio elemento, para escalonar listas.
 * Quem prefere movimento reduzido vê tudo direto, sem animação.
 */
@Directive({
  selector: '[bbReveal]',
  standalone: true,
  host: { class: 'bb-rv' },
})
export class BbRevealDirective implements AfterViewInit, OnDestroy {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly zone = inject(NgZone);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private io?: IntersectionObserver;

  ngAfterViewInit(): void {
    const el = this.el.nativeElement;
    if (
      !this.isBrowser ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      el.classList.add('bb-in');
      return;
    }

    this.zone.runOutsideAngular(() => {
      this.io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            e.target.classList.add('bb-in');
            this.io?.unobserve(e.target);
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
      );
      this.io.observe(el);
    });
  }

  ngOnDestroy(): void {
    this.io?.disconnect();
  }
}
