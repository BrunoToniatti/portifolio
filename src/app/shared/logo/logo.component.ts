import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Marca em texto: "Toniatti Software" com um cursor de terminal piscando. */
@Component({
  selector: 'app-logo',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="name">Toniatti</span>
    <span class="sub">Software</span>
    <span class="cursor" aria-hidden="true"></span>
  `,
  styles: [
    `
      :host {
        display: inline-flex;
        align-items: baseline;
        gap: 7px;
        font-family: var(--font-display);
        line-height: 1;
        white-space: nowrap;
      }
      .name {
        font-size: 1.2rem;
        font-weight: 700;
        letter-spacing: -0.02em;
        color: var(--text);
      }
      .sub {
        font-family: var(--font-mono);
        font-size: 0.82rem;
        font-weight: 500;
        color: var(--text-muted);
      }
      .cursor {
        width: 8px;
        height: 15px;
        margin-left: -3px;
        align-self: center;
        background: var(--primary);
        animation: blink 1.1s steps(1) infinite;
      }
    `,
  ],
})
export class LogoComponent {}
