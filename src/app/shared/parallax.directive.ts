import { isPlatformBrowser } from '@angular/common';
import { Directive, ElementRef, Input, NgZone, OnDestroy, OnInit, PLATFORM_ID, inject } from '@angular/core';

/**
 * Parallax leve: o elemento se desloca em velocidade diferente da rolagem.
 * Uso: <div [appParallax]="0.12"> (positivo = mais lento que a página).
 */
@Directive({
  selector: '[appParallax]',
  standalone: true,
})
export class ParallaxDirective implements OnInit, OnDestroy {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly zone = inject(NgZone);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  @Input() appParallax = 0.1;

  private frame = 0;
  private active = false;

  private readonly update = () => {
    this.frame = 0;
    const node = this.el.nativeElement;
    const rect = node.getBoundingClientRect();
    const center = rect.top + rect.height / 2 - window.innerHeight / 2;
    node.style.translate = `0 ${(center * -this.appParallax).toFixed(1)}px`;
  };

  private readonly onScroll = () => {
    if (!this.frame) this.frame = requestAnimationFrame(this.update);
  };

  ngOnInit(): void {
    if (!this.isBrowser) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    this.active = true;
    this.zone.runOutsideAngular(() => {
      window.addEventListener('scroll', this.onScroll, { passive: true });
      this.update();
    });
  }

  ngOnDestroy(): void {
    if (!this.active) return;
    window.removeEventListener('scroll', this.onScroll);
    cancelAnimationFrame(this.frame);
  }
}
