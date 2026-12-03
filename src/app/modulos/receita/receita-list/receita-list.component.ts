import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { take } from 'rxjs';
import { DescricaoReceita } from '../../../domain/descricao-receita.domain';
import { ReceitaService } from '../receita.service';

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

  public listaDescricoesReceita: DescricaoReceita[] = [];

  public ngOnInit(): void {
    this.listarReceita();
  }

  public editar(id: number): void {
    this.router.navigate(['editar', id], { relativeTo: this.route });
  }

  public listarReceita(): void {
    this.receitaService.listarReceita().pipe(take(1)).subscribe((res: DescricaoReceita[]) => {
      this.listaDescricoesReceita = res;
    });
  }
}
