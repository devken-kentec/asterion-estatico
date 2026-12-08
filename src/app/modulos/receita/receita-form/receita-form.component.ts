import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedService } from '../../../../shared/shared.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ReceitaService } from '../receita.service';
import { take } from 'rxjs';
import { DescricaoReceita } from '../../../domain/descricao-receita.domain';

@Component({
  selector: 'app-receita-form',
  imports: [
    RouterLink,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './receita-form.component.html',
  styleUrl: './receita-form.component.css'
})
export class ReceitaFormComponent {

    private fb = inject(FormBuilder);
    private sharedService = inject(SharedService);
    private receitaService = inject(ReceitaService);
    private route = inject(ActivatedRoute);

    receitaForm!: FormGroup;

    ngOnInit() {
      this.receitaForm = this.fb.group({
        id: [''],
        descricao: [''],
        status: ['']
      });

      this.editarReceita();
    }

    public editarReceita(): void {
      const id = Number(this.route.snapshot.paramMap.get('id'));
      if (!Number.isInteger(id) || id <= 0) return;

      this.receitaService.receitaById(id).pipe(take(1)).subscribe({
        next: (receita: DescricaoReceita) => this.receitaForm.patchValue(receita),
        error: (erro) => {
          console.error(erro);
          this.sharedService.warningShow('Não foi possível carregar a receita', 'Verifique e tente novamente.');
        },
      });
    }

    public salvarDescricaoReceita(): void{
      let form = this.receitaForm;
      let mensagem: string = ""
      if(form.value.id > 0){
        mensagem = "Registro Alterado!"
      } else {
        mensagem = "Registro Salvo!"
      }
      if(form.valid){
        this.receitaService.salvarReceita(form.value)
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
}
