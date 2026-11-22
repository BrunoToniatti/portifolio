import { Directive, HostListener, Input, inject } from '@angular/core';
import { DataLayerEventName, DataLayerParams } from './analytics.events';
import { DataLayerService } from './data-layer.service';

/**
 * Dispara um evento no dataLayer ao clicar no elemento.
 *
 * Uso:
 *   <a appTrackClick="cta_click" [trackParams]="{ cta_id: 'hero_primary' }">...</a>
 */
@Directive({
  selector: '[appTrackClick]',
  standalone: true,
})
export class TrackClickDirective {
  private readonly dataLayer = inject(DataLayerService);

  @Input({ required: true }) appTrackClick!: DataLayerEventName;
  @Input() trackParams: DataLayerParams = {};

  @HostListener('click')
  onClick(): void {
    this.dataLayer.push(this.appTrackClick, this.trackParams);
  }
}
