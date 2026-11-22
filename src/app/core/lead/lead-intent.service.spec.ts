import { LeadIntentService } from './lead-intent.service';

describe('LeadIntentService', () => {
  const module = { areaId: 'vendas', areaLabel: 'Vendas & CRM', moduleId: 'lead-scoring', moduleName: 'Lead scoring' };

  it('adiciona e remove módulos de IA ao alternar', () => {
    const service = new LeadIntentService();

    expect(service.toggleModule(module)).toBeTrue();
    expect(service.moduleCount()).toBe(1);
    expect(service.hasModule('lead-scoring')).toBeTrue();

    expect(service.toggleModule(module)).toBeFalse();
    expect(service.moduleCount()).toBe(0);
  });

  it('removeModule e clearModules limpam a seleção', () => {
    const service = new LeadIntentService();
    service.toggleModule(module);
    service.toggleModule({ ...module, moduleId: 'follow-up', moduleName: 'Follow-up' });

    service.removeModule('lead-scoring');
    expect(service.modules().map((m) => m.moduleId)).toEqual(['follow-up']);

    service.clearModules();
    expect(service.moduleCount()).toBe(0);
  });
});
