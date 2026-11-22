import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DL_EVENTS } from '../../core/analytics/analytics.events';
import { DataLayerService } from '../../core/analytics/data-layer.service';
import { TrackClickDirective } from '../../core/analytics/track-click.directive';
import { CONTACT, NAV_LINKS, SERVICES } from '../../core/content/site-content';
import { LeadIntentService } from '../../core/lead/lead-intent.service';
import { NavigationStateService } from '../../core/navigation/navigation-state.service';
import { IconComponent } from '../../shared/icon/icon.component';
import { LogoComponent } from '../../shared/logo/logo.component';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [IconComponent, LogoComponent, RevealDirective, TrackClickDirective],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  private readonly nav = inject(NavigationStateService);
  private readonly dataLayer = inject(DataLayerService);
  private readonly lead = inject(LeadIntentService);

  readonly year = new Date().getFullYear();
  readonly links = NAV_LINKS;
  readonly services = SERVICES;
  readonly contact = CONTACT;

  go(event: Event, id: string, label: string): void {
    event.preventDefault();
    this.nav.scrollTo(id);
    this.dataLayer.push(DL_EVENTS.NAV_CLICK, { link_text: label, link_target: id, menu_type: 'footer' });
  }

  pickService(event: Event, serviceId: string, title: string): void {
    event.preventDefault();
    this.lead.service.set(serviceId);
    this.nav.scrollTo('contato');
    this.dataLayer.push(DL_EVENTS.SERVICE_INTEREST, {
      service_id: serviceId,
      service_name: title,
      interaction_location: 'footer',
    });
  }
}
