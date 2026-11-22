import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DL_EVENTS } from '../../core/analytics/analytics.events';
import { DataLayerService } from '../../core/analytics/data-layer.service';
import { SectionViewDirective } from '../../core/analytics/section-view.directive';
import { SERVICES, Service } from '../../core/content/site-content';
import { LeadIntentService } from '../../core/lead/lead-intent.service';
import { NavigationStateService } from '../../core/navigation/navigation-state.service';
import { IconComponent } from '../../shared/icon/icon.component';
import { RevealDirective } from '../../shared/reveal.directive';
import { SpotlightDirective } from '../../shared/spotlight.directive';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [IconComponent, RevealDirective, SectionViewDirective, SpotlightDirective],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServicesComponent {
  private readonly lead = inject(LeadIntentService);
  private readonly nav = inject(NavigationStateService);
  private readonly dataLayer = inject(DataLayerService);

  readonly services = SERVICES;

  choose(event: Event, service: Service): void {
    event.preventDefault();
    this.lead.service.set(service.id);
    this.nav.scrollTo('contato');
    this.dataLayer.push(DL_EVENTS.SERVICE_INTEREST, {
      service_id: service.id,
      service_name: service.title,
      interaction_location: 'services_grid',
    });
  }
}
