import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';
import { SmoothScrollService } from './smooth-scroll.service';

@Injectable({ providedIn: 'root' })
export class NavigationStateService {
  private readonly document = inject(DOCUMENT);
  private readonly smooth = inject(SmoothScrollService);

  /** Seção visível no momento (usada para destacar o item do menu). */
  readonly activeSection = signal('inicio');

  /** Rola suavemente até a seção, descontando a altura do cabeçalho fixo. */
  scrollTo(id: string): void {
    const target = this.document.getElementById(id);
    if (!target) return;

    const headerHeight = this.document.querySelector('app-header .header')?.getBoundingClientRect().height ?? 72;
    const offset = id === 'inicio' ? 0 : -headerHeight;

    if (!this.smooth.scrollTo(id === 'inicio' ? 0 : target, offset)) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    this.document.defaultView?.history.replaceState(null, '', `#${id}`);
  }
}
