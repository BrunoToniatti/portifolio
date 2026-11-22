import { LeadIntentService } from './lead-intent.service';

describe('LeadIntentService', () => {
  const chat = { moduleId: 'chat-automatizado', moduleName: 'Chat automatizado' };
  const reports = { moduleId: 'relatorios-automaticos', moduleName: 'Relatórios automáticos' };

  it('adiciona e remove automações ao alternar', () => {
    const service = new LeadIntentService();

    expect(service.toggleModule(chat)).toBeTrue();
    expect(service.moduleCount()).toBe(1);
    expect(service.hasModule('chat-automatizado')).toBeTrue();

    expect(service.toggleModule(chat)).toBeFalse();
    expect(service.moduleCount()).toBe(0);
  });

  it('removeModule e clearModules limpam a seleção', () => {
    const service = new LeadIntentService();
    service.toggleModule(chat);
    service.toggleModule(reports);

    service.removeModule('chat-automatizado');
    expect(service.modules().map((m) => m.moduleId)).toEqual(['relatorios-automaticos']);

    service.clearModules();
    expect(service.moduleCount()).toBe(0);
  });
});
