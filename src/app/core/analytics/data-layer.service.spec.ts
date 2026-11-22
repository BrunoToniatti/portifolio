import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { DL_EVENTS } from './analytics.events';
import { DataLayerService } from './data-layer.service';

describe('DataLayerService', () => {
  let service: DataLayerService;

  beforeEach(() => {
    window.dataLayer = [];
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    service = TestBed.inject(DataLayerService);
  });

  it('envia o evento com os parâmetros para window.dataLayer', () => {
    service.push(DL_EVENTS.CTA_CLICK, { cta_id: 'hero_primary', cta_location: 'hero' });

    expect(window.dataLayer).toEqual([{ event: 'cta_click', cta_id: 'hero_primary', cta_location: 'hero' }]);
  });

  it('pushOnce envia o mesmo evento apenas uma vez', () => {
    service.pushOnce('section:ia', DL_EVENTS.SECTION_VIEW, { section_id: 'ia' });
    service.pushOnce('section:ia', DL_EVENTS.SECTION_VIEW, { section_id: 'ia' });

    expect(window.dataLayer.length).toBe(1);
  });

  it('init envia app_ready uma única vez', () => {
    service.init('dark');
    service.init('dark');

    const ready = window.dataLayer.filter((e) => e['event'] === DL_EVENTS.APP_READY);
    expect(ready.length).toBe(1);
    expect(ready[0]['theme']).toBe('dark');
  });
});
