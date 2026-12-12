import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { BbIconComponent } from './bb-icon.component';

/**
 * Emblema PROVISÓRIO da marca, feito só com tipografia e ícones.
 * Não é o logo da barbearia: substituir pelo logo oficial quando a barbearia autorizar e enviar o arquivo.
 * Os estilos ficam em styles/hero.scss (a página usa ViewEncapsulation.None, com tudo dentro de .bb).
 */
@Component({
  selector: 'bb-emblem',
  standalone: true,
  imports: [BbIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'bb-emb',
    'aria-hidden': 'true',
    '[class.bb-emb--sm]': "size() === 'sm'",
    '[class.bb-emb--md]': "size() === 'md'",
    '[class.bb-emb--lg]': "size() === 'lg'",
  },
  template: `
    <span class="bb-emb-ring"></span>
    @if (size() === 'sm') {
      <span class="bb-emb-b">B</span>
    } @else {
      <span class="bb-emb-top">Brutus</span>
      <span class="bb-emb-tools"><bb-icon name="razor" /><i>✦</i><bb-icon name="scissors" /></span>
      <span class="bb-emb-bot">Barbearia</span>
    }
  `,
})
export class BbEmblemComponent {
  readonly size = input<'sm' | 'md' | 'lg'>('md');
}
