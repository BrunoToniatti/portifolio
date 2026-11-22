import { isPlatformBrowser } from '@angular/common';
import { Directive, ElementRef, Input, OnDestroy, OnInit, PLATFORM_ID, Renderer2, RendererStyleFlags2, inject } from '@angular/core';

type RevealVariant = 'up' | 'left' | 'right' | 'scale';

/**
 * Anima o elemento quando ele entra na tela (IntersectionObserver).
 * Uso: <div appReveal="left" [revealDelay]="120">
 */
@Directive({
  selector: '[appReveal]',
  standalone: true,
})
export class RevealDirective implements OnInit, OnDestroy {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly renderer = inject(Renderer2);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private observer?: IntersectionObserver;

  @Input() appReveal: RevealVariant | '' = 'up';
  @Input() revealDelay = 0;

  ngOnInit(): void {
    const node = this.el.nativeElement;
    this.renderer.addClass(node, 'reveal');
    if (this.appReveal && this.appReveal !== 'up') {
      this.renderer.addClass(node, `reveal-${this.appReveal}`);
    }
    if (this.revealDelay) {
      this.renderer.setStyle(node, '--reveal-delay', `${this.revealDelay}ms`, RendererStyleFlags2.DashCase);
    }

    if (!this.isBrowser || !('IntersectionObserver' in window)) {
      this.renderer.addClass(node, 'is-visible');
      return;
    }

    this.observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          this.renderer.addClass(node, 'is-visible');
          this.observer?.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    this.observer.observe(node);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
