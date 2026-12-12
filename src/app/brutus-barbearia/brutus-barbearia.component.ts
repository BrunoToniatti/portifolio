import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BRUTUS } from './brutus.content';

/**
 * Página da Brutus Barbearia (MVP).
 * Auto-contida: só depende do Angular e da pasta atual, para poder ser movida
 * para outro repositório sem levar nada do portfólio.
 */
@Component({
  selector: 'app-brutus-barbearia',
  standalone: true,
  imports: [FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './brutus-barbearia.component.html',
  styleUrl: './brutus-barbearia.component.scss',
})
export class BrutusBarbeariaComponent {
  readonly b = BRUTUS;
  readonly menuOpen = signal(false);

  readonly nome = signal('');
  readonly servico = signal(BRUTUS.services[2].id);
  readonly barbeiro = signal('');
  readonly data = signal('');
  readonly tentou = signal(false);

  readonly nomeInvalido = computed(() => this.tentou() && this.nome().trim().length < 2);

  readonly whatsappHref = computed(() => this.link('Olá! Gostaria de agendar um horário na Brutus Barbearia.'));

  private link(text: string): string {
    return `https://wa.me/${this.b.whatsapp}?text=${encodeURIComponent(text)}`;
  }

  brl(valor: number): string {
    return `R$ ${valor.toLocaleString('pt-BR')}`;
  }

  escolherServico(id: string): void {
    this.servico.set(id);
    document.getElementById('agendar')?.scrollIntoView({ behavior: 'smooth' });
  }

  agendar(event: Event): void {
    event.preventDefault();
    this.tentou.set(true);
    if (this.nome().trim().length < 2) return;

    const s = this.b.services.find((x) => x.id === this.servico());
    const linhas = [
      `Olá! Sou ${this.nome().trim()} e quero agendar na Brutus Barbearia.`,
      `Serviço: ${s?.name ?? ''}`,
      this.barbeiro() ? `Barbeiro: ${this.barbeiro()}` : 'Barbeiro: tanto faz',
      this.data() ? `Dia preferido: ${this.formatarData(this.data())}` : '',
    ].filter(Boolean);
    window.open(this.link(linhas.join('\n')), '_blank', 'noopener');
  }

  private formatarData(iso: string): string {
    const [a, m, d] = iso.split('-');
    return `${d}/${m}/${a}`;
  }
}
