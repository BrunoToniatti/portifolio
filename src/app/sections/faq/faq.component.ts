import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { DL_EVENTS } from '../../core/analytics/analytics.events';
import { DataLayerService } from '../../core/analytics/data-layer.service';
import { SectionViewDirective } from '../../core/analytics/section-view.directive';
import { CONTACT, FAQ, FaqItem } from '../../core/content/site-content';
import { IconComponent } from '../../shared/icon/icon.component';
import { RevealDirective } from '../../shared/reveal.directive';
import { TrackClickDirective } from '../../core/analytics/track-click.directive';

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [IconComponent, RevealDirective, SectionViewDirective, TrackClickDirective],
  templateUrl: './faq.component.html',
  styleUrl: './faq.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FaqComponent {
  private readonly dataLayer = inject(DataLayerService);

  readonly items = FAQ;
  readonly contact = CONTACT;
  readonly openIndex = signal<number | null>(0);

  toggle(index: number, item: FaqItem): void {
    const opening = this.openIndex() !== index;
    this.openIndex.set(opening ? index : null);
    this.dataLayer.push(DL_EVENTS.FAQ_TOGGLE, {
      faq_question: item.question,
      faq_position: index + 1,
      action: opening ? 'open' : 'close',
    });
  }
}
