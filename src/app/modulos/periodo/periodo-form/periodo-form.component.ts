import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Periodo } from '../../../domain/periodo.domain';
import { SharedService } from '../../../../shared/shared.service';
import { MovimentoFinanceiroService } from '../../movimento-financeiro/movimento-financeiro.service';
import { PeriodoService } from '../periodo.service';
import { take } from 'rxjs';

@Component({
  selector: 'app-periodo-form',
  imports: [
        RouterLink,
        FormsModule,
        ReactiveFormsModule
  ],
  templateUrl: './periodo-form.component.html',
  styleUrl: './periodo-form.component.css'
})
export class PeriodoFormComponent {
    private fb = inject(FormBuilder);
    private sharedService = inject(SharedService);
    private movimentoFinanceiroService = inject(MovimentoFinanceiroService);
    private route = inject(ActivatedRoute);
    private periodoService = inject(PeriodoService);
    
    periodoForm!: FormGroup;
    
    ngOnInit() {
      this.periodoForm = this.fb.group({
        id: [''],
        mesAno: [''],
        status: ['']
      });

      this.editarPeriodo();
    }
  
    public salvarStatusPeriodo(): void{
      let form = this.periodoForm;
      let mensagem: string = ""
      if(form.value.id > 0){
        mensagem = "Registro Alterado!"
      } else {
        mensagem = "Registro Salvo!"
      }
      if(form.valid){
        this.periodoService.salvarPerido(form.value)
        .pipe(take(1))
        .subscribe({
          next: (res) => {
            console.log(res);
             this.sharedService.saveShow(mensagem, "Sucesso!!");
          },
          error: (err) => {
            console.log(err);
            this.sharedService.warningShow("Ops! Algo Errado!!", "Verifique o Console!");
          }
        });
      }
    } 

    public editarPeriodo(): void {
      const routeParams = this.route.snapshot.params;
      if(routeParams["id"] > 0){
        this.periodoService.periodoById(routeParams["id"])
        .pipe(take(1))
        .subscribe((res: Periodo) => {
          this.periodoForm.patchValue(res)
        })
      }
    }
}
