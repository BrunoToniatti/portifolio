import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DL_EVENTS } from '../../core/analytics/analytics.events';
import { DataLayerService } from '../../core/analytics/data-layer.service';
import { SectionViewDirective } from '../../core/analytics/section-view.directive';
import { AI_FEATURES, AiFeature } from '../../core/content/site-content';
import { LeadIntentService } from '../../core/lead/lead-intent.service';
import { NavigationStateService } from '../../core/navigation/navigation-state.service';
import { IconComponent } from '../../shared/icon/icon.component';
import { MagneticDirective } from '../../shared/magnetic.directive';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-automation',
  standalone: true,
  imports: [IconComponent, MagneticDirective, NgTemplateOutlet, RevealDirective, SectionViewDirective],
  templateUrl: './automation.component.html',
  styleUrl: './automation.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AutomationComponent {
  private readonly dataLayer = inject(DataLayerService);
  private readonly nav = inject(NavigationStateService);
  readonly lead = inject(LeadIntentService);

  readonly chat = AI_FEATURES[0];
  readonly reports = AI_FEATURES[1];

  /** Barras do gráfico de exemplo (altura em %). */
  readonly bars = [42, 55, 48, 63, 58, 74, 81];

  toggle(feature: AiFeature): void {
    const added = this.lead.toggleModule({ moduleId: feature.id, moduleName: feature.title });
    this.dataLayer.push(DL_EVENTS.AI_MODULE_TOGGLE, {
      ai_module: feature.id,
      action: added ? 'add' : 'remove',
      total_selected: this.lead.moduleCount(),
      interaction_location: 'automation_section',
    });
  }

  requestProposal(event: Event): void {
    event.preventDefault();
    this.nav.scrollTo('contato');
    this.dataLayer.push(DL_EVENTS.CTA_CLICK, {
      cta_id: 'automation_proposta',
      cta_text: 'Falar sobre automações',
      cta_location: 'automation',
      ai_modules_count: this.lead.moduleCount(),
    });
  }
}
