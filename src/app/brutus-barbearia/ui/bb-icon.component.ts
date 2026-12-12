import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { BbIconName } from '../brutus.data';

/**
 * Ícones de traço, 24x24, desenhados à mão para a página.
 * Cada traço tem pathLength="1", o que permite animar o "desenho" do ícone via CSS
 * (stroke-dasharray: 1; stroke-dashoffset: 1 -> 0).
 * Sem <use href="#..."> de propósito: com <base href> essas referências quebram em alguns navegadores.
 */
const ICONS: Record<BbIconName, string[]> = {
  scissors: [
    'M9 6.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
    'M9 17.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
    'M8.2 8.4 20 19',
    'M8.2 15.6 20 5',
  ],
  razor: ['M3 17 15.5 4.5a2.1 2.1 0 0 1 3 3L9 17', 'M9 17H3', 'M9 17l-2.5 3.5', 'M12.5 7.5l3 3'],
  comb: ['M3 8h18v3.5H3z', 'M5 11.5V18', 'M8 11.5V18', 'M11 11.5V18', 'M14 11.5V18', 'M17 11.5V18', 'M20 11.5v4'],
  star: ['M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9z'],
  pin: ['M12 21.5s-7-6.2-7-11.7a7 7 0 0 1 14 0c0 5.5-7 11.7-7 11.7z', 'M14.5 9.8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z'],
  clock: ['M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z', 'M12 7v5l3.2 2'],
  instagram: [
    'M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3z',
    'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z',
    'M17.3 6.7h.01',
  ],
  facebook: ['M15 3h-2.5A4.5 4.5 0 0 0 8 7.5V10H5.5v4H8v7h4v-7h3l.5-4H12V8a1 1 0 0 1 1-1h2z'],
  gift: ['M3 8h18v4H3z', 'M5 12v9h14v-9', 'M12 8v13', 'M12 8S10.6 3.2 8.1 3.6 6.4 8 12 8z', 'M12 8s1.4-4.8 3.9-4.4S17.6 8 12 8z'],
  layers: ['M12 3 2 8l10 5 10-5z', 'M2 12.5l10 5 10-5', 'M2 17l10 5 10-5'],
  parking: ['M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z', 'M9.5 17V7H13a3 3 0 0 1 0 6H9.5'],
  card: ['M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z', 'M2 10h20', 'M6 15h4'],
  paw: [
    'M12 12c-3 0-5.5 3.5-5.5 5.6 0 1.7 1.4 2.4 3 2.4 1 0 1.6-.5 2.5-.5s1.5.5 2.5.5c1.6 0 3-.7 3-2.4 0-2.1-2.5-5.6-5.5-5.6z',
    'M7.5 10a1.5 2 0 1 1-3 0 1.5 2 0 0 1 3 0z',
    'M11 5.6a1.5 2 0 1 1-3 0 1.5 2 0 0 1 3 0z',
    'M16 5.6a1.5 2 0 1 1-3 0 1.5 2 0 0 1 3 0z',
    'M19.5 10a1.5 2 0 1 1-3 0 1.5 2 0 0 1 3 0z',
  ],
  wifi: ['M2 8.8a15 15 0 0 1 20 0', 'M5.2 12.3a10 10 0 0 1 13.6 0', 'M8.6 15.8a5 5 0 0 1 6.8 0', 'M12 19.5h.01'],
  'arrow-right': ['M5 12h14', 'M13 6l6 6-6 6'],
  navigation: ['M3 11 21 3l-8 18-2-8z'],
  award: ['M18 9a6 6 0 1 1-12 0 6 6 0 0 1 12 0z', 'M8.6 14.2 7 22l5-3 5 3-1.6-7.8'],
  calendar: ['M5 5h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z', 'M4 10h16', 'M8 3v4', 'M16 3v4'],
};

@Component({
  selector: 'bb-icon',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'bb-icon', 'aria-hidden': 'true' },
  template: `
    <svg viewBox="0 0 24 24" focusable="false" [class.bb-solid]="solid()">
      @for (d of paths(); track $index) {
        <path [attr.d]="d" pathLength="1" />
      }
    </svg>
  `,
})
export class BbIconComponent {
  readonly name = input.required<BbIconName>();
  readonly paths = computed(() => ICONS[this.name()]);
  readonly solid = computed(() => this.name() === 'star');
}
