import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TrackClickDirective } from '../../core/analytics/track-click.directive';
import { CONTACT } from '../../core/content/site-content';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-whatsapp-float',
  standalone: true,
  imports: [IconComponent, TrackClickDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a
      class="fab"
      [href]="url"
      target="_blank"
      rel="noopener"
      aria-label="Conversar no WhatsApp"
      appTrackClick="contact_click"
      [trackParams]="{ contact_channel: 'whatsapp', interaction_location: 'floating_button' }"
    >
      <app-icon name="whatsapp" [size]="26" />
      <span class="label">Fale conosco</span>
    </a>
  `,
  styles: [
    `
      .fab {
        position: fixed;
        right: 22px;
        bottom: 22px;
        z-index: 90;
        display: flex;
        align-items: center;
        gap: 0;
        height: 58px;
        padding: 0 16px;
        border-radius: 999px;
        color: #fff;
        background: #25d366;
        box-shadow: 0 14px 30px -10px rgba(37, 211, 102, 0.6);
        animation: fab-in 0.8s var(--ease) 1.2s both;
        transition: transform 0.35s var(--ease), gap 0.35s var(--ease);
      }
      .fab::after {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: inherit;
        border: 2px solid #25d366;
        animation: ring 2.4s ease-out infinite;
      }
      .label {
        max-width: 0;
        overflow: hidden;
        white-space: nowrap;
        font-weight: 600;
        font-size: 0.92rem;
        transition: max-width 0.45s var(--ease);
      }
      .fab:hover {
        gap: 10px;
        transform: translateY(-3px);
      }
      .fab:hover .label {
        max-width: 140px;
      }
      @keyframes ring {
        0% { opacity: 0.7; transform: scale(1); }
        100% { opacity: 0; transform: scale(1.35); }
      }
      @keyframes fab-in {
        from { opacity: 0; transform: translateY(30px) scale(0.8); }
        to { opacity: 1; transform: none; }
      }
      @media (max-width: 600px) {
        .fab { right: 16px; bottom: 16px; height: 54px; padding: 0 14px; }
      }
    `,
  ],
})
export class WhatsappFloatComponent {
  readonly url = CONTACT.whatsappUrl;
}
