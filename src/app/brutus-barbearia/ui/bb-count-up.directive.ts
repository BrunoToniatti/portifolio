import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Directive, ElementRef, Input, NgZone, OnDestroy, PLATFORM_ID, inject } from '@angular/core';

/**
 * Conta de 0 até o valor quando o elemento aparece na tela.
 * Sem JavaScript ou com movimento reduzido, fica o valor final que já está no HTML.
 */
@Directive({
  selector: '[bbCountUp]',
  standalone: true,
})
export class BbCountUpDirective implements AfterViewInit, OnDestroy {
  @Input({ required: true }) bbCountUp!: number;
  @Input() decimals = 0;
  @Input() duration = 1600;

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly zone = inject(NgZone);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private io?: IntersectionObserver;
  private raf = 0;

  ngAfterViewInit(): void {
    if (
      !this.isBrowser ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const el = this.el.nativeElement;
    el.textContent = this.format(0);

    this.zone.runOutsideAngular(() => {
      this.io = new IntersectionObserver(
        ([entry]) => {
          if (!entry?.isIntersecting) return;
          this.io?.disconnect();
          this.run(el);
        },
        { threshold: 0.4 },
      );
      this.io.observe(el);
    });
  }

  private run(el: HTMLElement): void {
    const start = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / this.duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = this.format(this.bbCountUp * eased);
      if (p < 1) this.raf = requestAnimationFrame(step);
    };
    this.raf = requestAnimationFrame(step);
  }

  private format(v: number): string {
    return v.toFixed(this.decimals);
  }

  ngOnDestroy(): void {
    this.io?.disconnect();
    cancelAnimationFrame(this.raf);
  }
}
