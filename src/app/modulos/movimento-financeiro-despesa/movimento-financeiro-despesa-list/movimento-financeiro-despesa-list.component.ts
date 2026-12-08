import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { take } from 'rxjs';
import { MovimentoFinanceiroDespesa } from '../../../domain/movimento-financeiro.domain';
import { MovimentoFinanceiroDespesaService } from '../movimento-financeiro-despesa.service';

@Component({
  selector: 'app-movimento-financeiro-despesa-list',
  imports: [RouterLink, FormsModule, DatePipe],
  templateUrl: './movimento-financeiro-despesa-list.component.html',
  styleUrl: './movimento-financeiro-despesa-list.component.css',
})
export class MovimentoFinanceiroDespesaListComponent {
  private readonly movimentoFinanceiroDespesaService = inject(MovimentoFinanceiroDespesaService);

  listaDespesas: MovimentoFinanceiroDespesa[] = [];
  dataInicial = '';
  dataFinal = '';
  erro = '';

  ngOnInit(): void {
    this.listarDespesas();
  }

  listarDespesas(): void {
    this.erro = '';
    this.movimentoFinanceiroDespesaService.listarMovimentoFinanceiroDespesa().pipe(take(1)).subscribe({
      next: (despesas) => this.listaDespesas = despesas,
      error: () => this.erro = 'Não foi possível carregar os lançamentos de despesas.',
    });
  }

  listaAvancadaDespesa(): void {
    if (!this.dataInicial || !this.dataFinal) {
      this.erro = 'Informe as datas inicial e final para filtrar as despesas.';
      return;
    }
    if (this.dataInicial > this.dataFinal) {
      this.erro = 'A data inicial deve ser anterior ou igual à data final.';
      return;
    }

    this.erro = '';
    this.movimentoFinanceiroDespesaService.buscaAvancadaDespesa(this.dataInicial, this.dataFinal).pipe(take(1)).subscribe({
      next: (despesas) => this.listaDespesas = despesas,
      error: () => this.erro = 'Não foi possível buscar despesas nesse período.',
    });
  }

  limparFiltro(): void {
    this.dataInicial = '';
    this.dataFinal = '';
    this.listarDespesas();
  }
}
