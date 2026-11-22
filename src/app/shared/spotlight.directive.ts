import { Directive, ElementRef, NgZone, OnDestroy, OnInit, inject } from '@angular/core';

/**
 * Faz um brilho seguir o cursor dentro do cartão (efeito "spotlight").
 * Atualiza as variáveis CSS --mx e --my fora da zona do Angular (sem custo de change detection).
 */
@Directive({
  selector: '[appSpotlight]',
  standalone: true,
  host: { class: 'spotlight' },
})
export class SpotlightDirective implements OnInit, OnDestroy {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly zone = inject(NgZone);

  private readonly onMove = (event: PointerEvent) => {
    const node = this.el.nativeElement;
    const rect = node.getBoundingClientRect();
    node.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    node.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  ngOnInit(): void {
    this.zone.runOutsideAngular(() => {
      this.el.nativeElement.addEventListener('pointermove', this.onMove, { passive: true });
    });
  }

  ngOnDestroy(): void {
    this.el.nativeElement.removeEventListener('pointermove', this.onMove);
  }
}
