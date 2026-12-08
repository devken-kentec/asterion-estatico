import { Component, inject } from '@angular/core';
import { Periodo } from '../../../domain/periodo.domain';
import { PeriodoService } from '../periodo.service';
import { take } from 'rxjs';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { SharedService } from '../../../../shared/shared.service';

@Component({
  selector: 'app-periodo-list',
  imports: [
    RouterLink
  ],
  templateUrl: './periodo-list.component.html',
  styleUrl: './periodo-list.component.css',
  preserveWhitespaces: true
})
export class PeriodoListComponent {

  private periodoService = inject(PeriodoService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private sharedService = inject(SharedService);

  public listaPeriodos: Periodo[] = [];

  public idInativar: number = 0;

  public ngOnInit(): void {
    this.listarPeriodos();
  }

  public editar(id: number): void {
     this.router.navigate(["editar", id], { relativeTo: this.route });
  }

  public pegarId(id: number): void {
    this.idInativar = id;
  }

  public listarPeriodos(): void {
    this.periodoService.listarPeriodos().pipe(take(1)).subscribe((res: Periodo[]) => {
      this.listaPeriodos = res;
    });
  }

  public inativarPeriodo(id: number): void {
      this.periodoService.inativarPeriodo(id).pipe(take(1)).subscribe({
         next: (res) => {
            //console.log(res);
            this.listarPeriodos();
            this.sharedService.removeShow("Este período foi Inativado", "Muito bem.");
          },
          error: (err) => {
            //console.log(err);
            this.sharedService.warningShow('Não foi possível inativar a receita', 'Verifique e tente novamente.');
          }
      });
  }
}
