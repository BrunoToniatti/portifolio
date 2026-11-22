import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AutomationComponent } from '../../sections/automation/automation.component';
import { ContactComponent } from '../../sections/contact/contact.component';
import { FaqComponent } from '../../sections/faq/faq.component';
import { HeroComponent } from '../../sections/hero/hero.component';
import { ProcessComponent } from '../../sections/process/process.component';
import { ProjectsComponent } from '../../sections/projects/projects.component';
import { ServicesComponent } from '../../sections/services/services.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    ServicesComponent,
    AutomationComponent,
    ProcessComponent,
    ProjectsComponent,
    FaqComponent,
    ContactComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-hero />
    <app-services />
    <app-automation />
    <app-process />
    <app-projects />
    <app-faq />
    <app-contact />
  `,
})
export class HomeComponent {}
