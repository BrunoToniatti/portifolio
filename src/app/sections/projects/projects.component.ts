import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DL_EVENTS } from '../../core/analytics/analytics.events';
import { DataLayerService } from '../../core/analytics/data-layer.service';
import { SectionViewDirective } from '../../core/analytics/section-view.directive';
import { PROJECTS, Project } from '../../core/content/site-content';
import { IconComponent } from '../../shared/icon/icon.component';
import { RevealDirective } from '../../shared/reveal.directive';
import { SpotlightDirective } from '../../shared/spotlight.directive';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [IconComponent, RevealDirective, SectionViewDirective, SpotlightDirective],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsComponent {
  private readonly dataLayer = inject(DataLayerService);
  readonly projects = PROJECTS;

  host(url: string): string {
    try {
      return new URL(url).host.replace(/^www\./, '');
    } catch {
      return url;
    }
  }

  track(project: Project): void {
    this.dataLayer.push(DL_EVENTS.CASE_CLICK, {
      project_name: project.title,
      link_url: project.url,
      outbound: true,
    });
  }
}
