import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SectionViewDirective } from '../../core/analytics/section-view.directive';
import { PROCESS, TECH_STACK } from '../../core/content/site-content';
import { IconComponent } from '../../shared/icon/icon.component';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-process',
  standalone: true,
  imports: [IconComponent, RevealDirective, SectionViewDirective],
  templateUrl: './process.component.html',
  styleUrl: './process.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProcessComponent {
  readonly steps = PROCESS;
  readonly tech = TECH_STACK;
  readonly techRowA = TECH_STACK.slice(0, Math.ceil(TECH_STACK.length / 2));
  readonly techRowB = TECH_STACK.slice(Math.ceil(TECH_STACK.length / 2));
}
