import { isPlatformBrowser } from '@angular/common';
import { Directive, ElementRef, Input, OnDestroy, OnInit, PLATFORM_ID, inject } from '@angular/core';
import { NavigationStateService } from '../navigation/navigation-state.service';
import { DL_EVENTS } from './analytics.events';
import { DataLayerService } from './data-layer.service';

/**
 * Marca uma seção da página. Faz duas coisas:
 *  1. Envia `section_view` ao dataLayer (uma vez) quando ~35% da seção aparece.
 *  2. Informa ao menu qual seção está ativa (scrollspy).
 *
 * Uso: <section id="servicos" appSectionView="servicos" sectionName="Serviços">
 */
@Directive({
  selector: '[appSectionView]',
  standalone: true,
})
export class SectionViewDirective implements OnInit, OnDestroy {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly dataLayer = inject(DataLayerService);
  private readonly nav = inject(NavigationStateService);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  @Input({ required: true }) appSectionView!: string;
  @Input() sectionName = '';

  private viewObserver?: IntersectionObserver;
  private spyObserver?: IntersectionObserver;

  ngOnInit(): void {
    if (!this.isBrowser || !('IntersectionObserver' in window)) return;

    const node = this.el.nativeElement;

    // Considera "vista" quando a seção ocupa ao menos 35% da própria altura
    // ou 35% da tela (seções altas no mobile nunca chegam a 35% de si mesmas).
    this.viewObserver = new IntersectionObserver(
      ([entry]) => {
        const visibleBase = Math.min(entry.boundingClientRect.height, window.innerHeight);
        if (entry.isIntersecting && entry.intersectionRect.height >= visibleBase * 0.35) {
          this.dataLayer.pushOnce(`section:${this.appSectionView}`, DL_EVENTS.SECTION_VIEW, {
            section_id: this.appSectionView,
            section_name: this.sectionName || this.appSectionView,
          });
          this.viewObserver?.disconnect();
        }
      },
      { threshold: Array.from({ length: 21 }, (_, i) => i / 20) },
    );
    this.viewObserver.observe(node);

    this.spyObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) this.nav.activeSection.set(this.appSectionView);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    this.spyObserver.observe(node);
  }

  ngOnDestroy(): void {
    this.viewObserver?.disconnect();
    this.spyObserver?.disconnect();
  }
}
