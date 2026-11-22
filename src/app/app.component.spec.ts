import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    window.dataLayer = [];
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('cria a aplicação com cabeçalho e rodapé', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('app-header')).toBeTruthy();
    expect(el.querySelector('app-footer')).toBeTruthy();
  });

  it('envia app_ready ao dataLayer na inicialização', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();

    expect(window.dataLayer.some((e) => e['event'] === 'app_ready')).toBeTrue();
  });
});
