import { DOCUMENT } from '@angular/common';
import { Injectable, effect, inject, signal } from '@angular/core';
import { DL_EVENTS } from '../analytics/analytics.events';
import { DataLayerService } from '../analytics/data-layer.service';

export type Theme = 'dark' | 'light';

const STORAGE_KEY = 'ts-theme';
const THEME_COLOR: Record<Theme, string> = { dark: '#0b0f14', light: '#f6f8fa' };

/**
 * Controla o tema claro/escuro.
 * O tema inicial é definido por um script no index.html (antes do Angular)
 * para evitar o "flash" de tema errado; aqui apenas lemos e mantemos o estado.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly dataLayer = inject(DataLayerService);

  readonly theme = signal<Theme>(this.readInitial());

  constructor() {
    effect(() => {
      const theme = this.theme();
      const root = this.document.documentElement;
      root.setAttribute('data-theme', theme);
      this.document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme]);
    });
  }

  toggle(): void {
    const next: Theme = this.theme() === 'dark' ? 'light' : 'dark';
    this.theme.set(next);

    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* armazenamento indisponível: o tema vale só para esta visita */
    }

    this.dataLayer.push(DL_EVENTS.THEME_CHANGE, { theme: next, method: 'toggle' });
  }

  private readInitial(): Theme {
    const attr = this.document.documentElement.getAttribute('data-theme');
    return attr === 'light' ? 'light' : 'dark';
  }
}
