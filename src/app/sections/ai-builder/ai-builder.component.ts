import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { DL_EVENTS } from '../../core/analytics/analytics.events';
import { DataLayerService } from '../../core/analytics/data-layer.service';
import { SectionViewDirective } from '../../core/analytics/section-view.directive';
import { AI_AREAS, AiArea, AiModule } from '../../core/content/site-content';
import { LeadIntentService } from '../../core/lead/lead-intent.service';
import { NavigationStateService } from '../../core/navigation/navigation-state.service';
import { IconComponent } from '../../shared/icon/icon.component';
import { RevealDirective } from '../../shared/reveal.directive';
import { SpotlightDirective } from '../../shared/spotlight.directive';

@Component({
  selector: 'app-ai-builder',
  standalone: true,
  imports: [IconComponent, RevealDirective, SectionViewDirective, SpotlightDirective],
  templateUrl: './ai-builder.component.html',
  styleUrl: './ai-builder.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AiBuilderComponent {
  private readonly dataLayer = inject(DataLayerService);
  private readonly nav = inject(NavigationStateService);
  readonly lead = inject(LeadIntentService);

  readonly areas = AI_AREAS;
  readonly activeId = signal(AI_AREAS[0].id);
  readonly active = computed(() => this.areas.find((a) => a.id === this.activeId()) ?? this.areas[0]);

  /** Quantos módulos selecionados em cada área (badge nas abas). */
  readonly countByArea = computed(() => {
    const counts: Record<string, number> = {};
    for (const m of this.lead.modules()) counts[m.areaId] = (counts[m.areaId] ?? 0) + 1;
    return counts;
  });

  readonly steps = [
    { n: '01', title: 'Você escolhe', text: 'Selecione as áreas e os recursos de IA que fazem sentido para o seu negócio.' },
    { n: '02', title: 'Nós integramos', text: 'Conectamos a IA aos seus sistemas e dados, com segurança e sem parar sua operação.' },
    { n: '03', title: 'Você colhe', text: 'Sua equipe usa a IA no dia a dia, e nós medimos e evoluímos os resultados.' },
  ];

  selectArea(area: AiArea): void {
    if (area.id === this.activeId()) return;
    this.activeId.set(area.id);
    this.dataLayer.push(DL_EVENTS.AI_AREA_SELECT, { ai_area: area.id, ai_area_label: area.label });
  }

  toggle(area: AiArea, module: AiModule): void {
    const added = this.lead.toggleModule({
      areaId: area.id,
      areaLabel: area.label,
      moduleId: module.id,
      moduleName: module.name,
    });

    this.dataLayer.push(DL_EVENTS.AI_MODULE_TOGGLE, {
      ai_area: area.id,
      ai_module: module.id,
      action: added ? 'add' : 'remove',
      total_selected: this.lead.moduleCount(),
    });
  }

  remove(moduleId: string, areaId: string): void {
    this.lead.removeModule(moduleId);
    this.dataLayer.push(DL_EVENTS.AI_MODULE_TOGGLE, {
      ai_area: areaId,
      ai_module: moduleId,
      action: 'remove',
      total_selected: this.lead.moduleCount(),
    });
  }

  requestProposal(): void {
    this.nav.scrollTo('contato');
    this.dataLayer.push(DL_EVENTS.CTA_CLICK, {
      cta_id: 'ai_builder_proposta',
      cta_text: 'Quero essa IA no meu negócio',
      cta_location: 'ai_builder',
      ai_modules_count: this.lead.moduleCount(),
    });
  }
}
