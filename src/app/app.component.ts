import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DataLayerService } from './core/analytics/data-layer.service';
import { ThemeService } from './core/theme/theme.service';
import { FooterComponent } from './layout/footer/footer.component';
import { HeaderComponent } from './layout/header/header.component';
import { WhatsappFloatComponent } from './layout/whatsapp-float/whatsapp-float.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, WhatsappFloatComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <app-header />
    <main id="conteudo">
      <router-outlet />
    </main>
    <app-footer />
    <app-whatsapp-float />
  `,
  styles: [
    `
      :host {
        display: block;
        min-height: 100vh;
      }
      main {
        display: block;
        overflow-x: clip;
      }
      .skip-link {
        position: fixed;
        left: 16px;
        top: 16px;
        z-index: 200;
        padding: 10px 16px;
        border-radius: 10px;
        background: var(--primary);
        color: #fff;
        font-weight: 600;
      }
      .skip-link:not(:focus) {
        width: 1px;
        height: 1px;
        padding: 0;
        overflow: hidden;
        clip: rect(0 0 0 0);
        white-space: nowrap;
      }
    `,
  ],
})
export class AppComponent implements OnInit {
  private readonly dataLayer = inject(DataLayerService);
  private readonly theme = inject(ThemeService);

  ngOnInit(): void {
    this.dataLayer.init(this.theme.theme());
  }
}
