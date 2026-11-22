import { ChangeDetectionStrategy, Component, effect, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { DL_EVENTS } from '../../core/analytics/analytics.events';
import { DataLayerService } from '../../core/analytics/data-layer.service';
import { SectionViewDirective } from '../../core/analytics/section-view.directive';
import { TrackClickDirective } from '../../core/analytics/track-click.directive';
import { AI_FEATURES, CONTACT, SERVICES } from '../../core/content/site-content';
import { LeadIntentService } from '../../core/lead/lead-intent.service';
import { IconComponent } from '../../shared/icon/icon.component';
import { RevealDirective } from '../../shared/reveal.directive';

const FORM_ID = 'contato_proposta';

type FieldName = 'name' | 'company' | 'contact' | 'service' | 'message';

/** Aceita e-mail válido ou telefone/WhatsApp com 10 a 13 dígitos. */
function emailOrPhone(control: AbstractControl<string>): ValidationErrors | null {
  const value = (control.value ?? '').trim();
  if (!value) return null;
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
  const digits = value.replace(/\D/g, '');
  const isPhone = /^[\d\s()+-]+$/.test(value) && digits.length >= 10 && digits.length <= 13;
  return isEmail || isPhone ? null : { emailOrPhone: true };
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [IconComponent, ReactiveFormsModule, RevealDirective, SectionViewDirective, TrackClickDirective],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactComponent {
  private readonly fb = inject(FormBuilder);
  private readonly dataLayer = inject(DataLayerService);
  readonly lead = inject(LeadIntentService);

  readonly contact = CONTACT;
  readonly aiFeatures = AI_FEATURES;
  readonly serviceOptions = [
    ...SERVICES.map((s) => ({ id: s.id, label: s.title })),
    { id: 'nao-sei', label: 'Ainda não sei, quero uma orientação' },
  ];

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    company: [''],
    contact: ['', [Validators.required, emailOrPhone]],
    service: ['', Validators.required],
    message: ['', Validators.maxLength(1000)],
  });

  readonly submitted = signal(false);
  readonly whatsappLink = signal('');
  private started = false;

  constructor() {
    // Quando o visitante escolhe um serviço em outra seção, pré-seleciona no formulário.
    effect(() => {
      const service = this.lead.service();
      if (service) this.form.controls.service.setValue(service);
    });
  }

  onFormFocus(): void {
    if (this.started) return;
    this.started = true;
    this.dataLayer.push(DL_EVENTS.FORM_START, { form_id: FORM_ID });
  }

  invalid(field: FieldName): boolean {
    const control = this.form.controls[field];
    return control.invalid && (control.touched || control.dirty);
  }

  toggleFeature(moduleId: string, moduleName: string): void {
    const added = this.lead.toggleModule({ moduleId, moduleName });
    this.dataLayer.push(DL_EVENTS.AI_MODULE_TOGGLE, {
      ai_module: moduleId,
      action: added ? 'add' : 'remove',
      total_selected: this.lead.moduleCount(),
      interaction_location: 'contact_form',
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      const errorFields = Object.entries(this.form.controls)
        .filter(([, c]) => c.invalid)
        .map(([key]) => key);
      this.dataLayer.push(DL_EVENTS.FORM_ERROR, { form_id: FORM_ID, error_fields: errorFields });
      return;
    }

    const value = this.form.getRawValue();
    const serviceLabel = this.serviceOptions.find((o) => o.id === value.service)?.label ?? value.service;
    const modules = this.lead.modules();

    // Somente dados não pessoais vão para o dataLayer.
    this.dataLayer.push(DL_EVENTS.GENERATE_LEAD, {
      form_id: FORM_ID,
      lead_channel: 'whatsapp',
      service_interest: value.service,
      ai_modules_count: modules.length,
      ai_modules: modules.map((m) => m.moduleId),
      has_company: !!value.company.trim(),
      has_message: !!value.message.trim(),
    });

    const lines = [
      'Olá! Vim pelo site da Toniatti Software.',
      '',
      `*Nome:* ${value.name.trim()}`,
      value.company.trim() ? `*Empresa:* ${value.company.trim()}` : '',
      `*Contato:* ${value.contact.trim()}`,
      `*Interesse:* ${serviceLabel}`,
      modules.length ? `*Automações com IA:* ${modules.map((m) => m.moduleName).join(', ')}` : '',
      value.message.trim() ? `\n*Mensagem:* ${value.message.trim()}` : '',
    ].filter((line, i) => line !== '' || i === 1);

    const link = `${this.contact.whatsappUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
    this.whatsappLink.set(link);
    this.submitted.set(true);
    window.open(link, '_blank', 'noopener');
  }

  reset(): void {
    this.form.reset();
    this.lead.service.set('');
    this.submitted.set(false);
    this.started = false;
  }
}
