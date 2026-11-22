import { Injectable, computed, signal } from '@angular/core';

export interface SelectedAiModule {
  areaId: string;
  areaLabel: string;
  moduleId: string;
  moduleName: string;
}

/**
 * Guarda o que o visitante demonstrou interesse durante a navegação
 * (serviço escolhido e módulos de IA montados no configurador),
 * para pré-preencher o formulário de contato.
 */
@Injectable({ providedIn: 'root' })
export class LeadIntentService {
  /** Sem checagem de igualdade: escolher o mesmo serviço de novo volta a pré-selecioná-lo no formulário. */
  readonly service = signal<string>('', { equal: () => false });
  readonly modules = signal<SelectedAiModule[]>([]);
  readonly moduleCount = computed(() => this.modules().length);

  hasModule(moduleId: string): boolean {
    return this.modules().some((m) => m.moduleId === moduleId);
  }

  /** Adiciona ou remove um módulo. Retorna true se ficou selecionado. */
  toggleModule(module: SelectedAiModule): boolean {
    const exists = this.hasModule(module.moduleId);
    this.modules.update((list) =>
      exists ? list.filter((m) => m.moduleId !== module.moduleId) : [...list, module],
    );
    return !exists;
  }

  removeModule(moduleId: string): void {
    this.modules.update((list) => list.filter((m) => m.moduleId !== moduleId));
  }

  clearModules(): void {
    this.modules.set([]);
  }
}
