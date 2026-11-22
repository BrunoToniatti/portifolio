import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class NavigationStateService {
  private readonly document = inject(DOCUMENT);

  /** Seção visível no momento (usada para destacar o item do menu). */
  readonly activeSection = signal('inicio');

  /** Rola suavemente até a seção, respeitando a altura do cabeçalho fixo. */
  scrollTo(id: string): void {
    const target = this.document.getElementById(id);
    if (!target) return;

    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    this.document.defaultView?.history.replaceState(null, '', `#${id}`);
  }
}
