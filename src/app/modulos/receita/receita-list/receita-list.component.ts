import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { take } from 'rxjs';
import { DescricaoReceita } from '../../../domain/descricao-receita.domain';
import { ReceitaService } from '../receita.service';
import { SharedService } from '../../../../shared/shared.service';

@Component({
  selector: 'app-receita-list',
  imports: [RouterLink],
  templateUrl: './receita-list.component.html',
  styleUrl: './receita-list.component.css',
  preserveWhitespaces: true
})
export class ReceitaListComponent {

  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private receitaService = inject(ReceitaService);
  private sharedService = inject(SharedService);

  public listaDescricoesReceita: DescricaoReceita[] = [];
  public idInativar = 0;

  public get descricaoSelecionada(): string {
    return this.listaDescricoesReceita.find((receita) => receita.id === this.idInativar)?.descricao ?? '';
  }

  public ngOnInit(): void {
    this.listarReceita();
  }

  public editar(id: number): void {
    this.router.navigate(['editar', id], { relativeTo: this.route });
  }

  public pegarId(id: number): void {
    this.idInativar = id;
  }

  public listarReceita(): void {
    this.receitaService.listarReceita().pipe(take(1)).subscribe((res: DescricaoReceita[]) => {
      this.listaDescricoesReceita = res;
    });
  }

  public inativarReceita(id: number): void {
    this.receitaService.inativarReceita(id).pipe(take(1)).subscribe({
      next: () => {
        this.listarReceita();
        this.sharedService.removeShow("Este período foi Inativado", "Muito bem.");
        this.idInativar = 0;
      },
      error: (erro) => {
        console.error(erro);
        this.sharedService.warningShow('Não foi possível inativar a receita', 'Verifique e tente novamente.');
      },
    });
  }
}
