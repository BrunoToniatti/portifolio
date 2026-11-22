import { isPlatformBrowser } from '@angular/common';
import {
  Directive,
  ElementRef,
  Input,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  Renderer2,
  RendererStyleFlags2,
  inject,
} from '@angular/core';

type RevealVariant = 'up' | 'left' | 'right' | 'scale' | 'stagger';

/**
 * Anima o elemento quando ele entra na tela (IntersectionObserver).
 * - appReveal="left|right|scale": o próprio elemento entra.
 * - appReveal="stagger": os filhos entram um após o outro.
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
    if (this.appReveal === 'stagger') {
      this.renderer.addClass(node, 'reveal-stagger');
    } else {
      this.renderer.addClass(node, 'reveal');
      if (this.appReveal && this.appReveal !== 'up') {
        this.renderer.addClass(node, `reveal-${this.appReveal}`);
      }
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
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' },
    );
    this.observer.observe(node);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
