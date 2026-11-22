import { isPlatformBrowser } from '@angular/common';
import { Directive, ElementRef, Input, NgZone, OnDestroy, OnInit, PLATFORM_ID, inject } from '@angular/core';

/**
 * Efeito "magnético": o botão acompanha levemente o cursor.
 * Usa a propriedade CSS `translate` (independente de `transform`), então não conflita
 * com as animações de hover/click já existentes. Só em dispositivos com mouse.
 */
@Directive({
  selector: '[appMagnetic]',
  standalone: true,
})
export class MagneticDirective implements OnInit, OnDestroy {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly zone = inject(NgZone);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private enabled = false;

  @Input() magneticStrength = 0.25;

  private readonly onMove = (e: PointerEvent) => {
    const node = this.el.nativeElement;
    const rect = node.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * this.magneticStrength;
    const y = (e.clientY - rect.top - rect.height / 2) * this.magneticStrength * 1.4;
    node.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
  };

  private readonly onLeave = () => {
    this.el.nativeElement.style.translate = '0px 0px';
  };

  ngOnInit(): void {
    if (!this.isBrowser) return;
    const media = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    if (!media.matches) return;

    this.enabled = true;
    const node = this.el.nativeElement;
    this.zone.runOutsideAngular(() => {
      node.addEventListener('pointermove', this.onMove, { passive: true });
      node.addEventListener('pointerleave', this.onLeave, { passive: true });
    });
  }

  ngOnDestroy(): void {
    if (!this.enabled) return;
    this.el.nativeElement.removeEventListener('pointermove', this.onMove);
    this.el.nativeElement.removeEventListener('pointerleave', this.onLeave);
  }
}
