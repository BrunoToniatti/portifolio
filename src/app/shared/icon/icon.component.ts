import { ChangeDetectionStrategy, Component, Input, inject } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { IconName, iconSvg } from './icons';

@Component({
  selector: 'app-icon',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
  host: {
    '[innerHTML]': 'svg',
    '[style.width.px]': 'size',
    '[style.height.px]': 'size',
  },
  styles: [
    `
      :host {
        display: inline-flex;
        flex-shrink: 0;
        line-height: 0;
      }
      :host ::ng-deep svg {
        width: 100%;
        height: 100%;
      }
    `,
  ],
})
export class IconComponent {
  private readonly sanitizer = inject(DomSanitizer);

  svg: SafeHtml = '';

  /** Tamanho em pixels. */
  @Input() size = 20;

  /** Os SVGs vêm de uma lista fixa interna (icons.ts), nunca de entrada do usuário. */
  @Input({ required: true })
  set name(value: IconName) {
    this.svg = this.sanitizer.bypassSecurityTrustHtml(iconSvg(value));
  }
}
