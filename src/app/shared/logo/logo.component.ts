import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

let uid = 0;

@Component({
  selector: 'app-logo',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg class="mark" viewBox="0 0 40 40" aria-hidden="true">
      <defs>
        <linearGradient [attr.id]="gradientId" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-color="#22d3ee" />
          <stop offset=".5" stop-color="#7c6cff" />
          <stop offset="1" stop-color="#d946ef" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="38" height="38" rx="11" [attr.fill]="'url(#' + gradientId + ')'" />
      <path d="M11 13.5h18M20 13.5V27" stroke="#fff" stroke-width="3.2" stroke-linecap="round" />
      <circle cx="11" cy="13.5" r="2.6" fill="#fff" />
      <circle cx="29" cy="13.5" r="2.6" fill="#fff" />
      <circle cx="20" cy="29" r="3" fill="none" stroke="#fff" stroke-width="2.2" />
    </svg>
    @if (showText) {
      <span class="word">
        <strong>Toniatti</strong>
        <span>Software</span>
      </span>
    }
  `,
  styles: [
    `
      :host {
        display: inline-flex;
        align-items: center;
        gap: 11px;
      }
      .mark {
        width: 38px;
        height: 38px;
        filter: drop-shadow(0 6px 16px var(--glow));
        transition: transform 0.6s var(--ease);
      }
      :host(:hover) .mark {
        transform: rotate(-8deg) scale(1.05);
      }
      .word {
        display: flex;
        flex-direction: column;
        line-height: 1;
        font-family: var(--font-display);
      }
      strong {
        font-size: 1.12rem;
        font-weight: 700;
        letter-spacing: -0.02em;
      }
      .word span {
        margin-top: 3px;
        font-family: var(--font-mono);
        font-size: 0.62rem;
        letter-spacing: 0.32em;
        text-transform: uppercase;
        color: var(--text-muted);
      }
    `,
  ],
})
export class LogoComponent {
  @Input() showText = true;
  readonly gradientId = `ts-logo-gradient-${++uid}`;
}
