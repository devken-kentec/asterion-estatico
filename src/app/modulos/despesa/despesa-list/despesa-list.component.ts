import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DespesaService } from '../despesa.service';
import { take } from 'rxjs';
import { DescricaoDespesa } from '../../../domain/descricao-despesa.domain';
import { SharedService } from '../../../../shared/shared.service';

@Component({
  selector: 'app-despesa-list',
  imports: [
      RouterLink
  ],
  templateUrl: './despesa-list.component.html',
  styleUrl: './despesa-list.component.css',
  preserveWhitespaces: true
})
export class DespesaListComponent {

  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private despesaService = inject(DespesaService);
  private sharedService = inject(SharedService);

  public listarDespesas: DescricaoDespesa[] = [];
  public idInativar = 0;

  public get descricaoSelecionada(): string {
    return this.listarDespesas.find((despesa) => despesa.id === this.idInativar)?.descricao ?? '';
  }

  public ngOnInit(): void {
    this.listarDespesa();
  }

  public editar(id: number){
      this.router.navigate(["editar", id], { relativeTo: this.route });
  }

  public pegarId(id: number): void {
    this.idInativar = id;
  }
  
  public listarDespesa(): void {
    this.despesaService.listarDespesa().pipe(take(1)).subscribe((res: DescricaoDespesa[]) => {
      this.listarDespesas = res;
    });
  }

  public inativarDespesa(id: number): void {
    this.despesaService.inativarDespesa(id).pipe(take(1)).subscribe({
      next: () => {
        this.listarDespesa();
        this.sharedService.removeShow("Este período foi Inativado", "Muito bem.");
        this.idInativar = 0;
      },
      error: (erro) => {
        console.error(erro);
        this.sharedService.warningShow('Não foi possível inativar a despesa', 'Verifique e tente novamente.');
      },
    });
  }
}
