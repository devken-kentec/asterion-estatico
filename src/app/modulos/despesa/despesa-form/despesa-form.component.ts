import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { take } from 'rxjs';
import { SharedService } from '../../../../shared/shared.service';
import { DescricaoDespesa } from '../../../domain/descricao-despesa.domain';
import { DespesaService } from '../despesa.service';

@Component({
  selector: 'app-despesa-form',
  imports: [
    RouterLink,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './despesa-form.component.html',
  styleUrl: './despesa-form.component.css'
})
export class DespesaFormComponent {

  private fb = inject(FormBuilder);
  private sharedService = inject(SharedService);
  private despesaService = inject(DespesaService);
  private route = inject(ActivatedRoute);

  despesaForm!: FormGroup;

  ngOnInit(): void {
    this.despesaForm = this.fb.group({
      id: [''],
      descricao: [''],
      status: ['']
    });

    this.editarDespesa();
  }

  public editarDespesa(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!Number.isInteger(id) || id <= 0) return;

    this.despesaService.despesaById(id).pipe(take(1)).subscribe({
      next: (despesa: DescricaoDespesa) => this.despesaForm.patchValue(despesa),
      error: (erro) => {
        console.error(erro);
        this.sharedService.warningShow('Não foi possível carregar a despesa', 'Verifique e tente novamente.');
      },
    });
  }

  public salvarDescricaoDespesa(): void {
    if (this.despesaForm.invalid) return;

    const despesa = this.despesaForm.getRawValue() as DescricaoDespesa;
    const mensagem = despesa.id > 0 ? 'Registro alterado!' : 'Registro salvo!';

    this.despesaService.salvarDespesa(despesa).pipe(take(1)).subscribe({
      next: (res) => {
        this.despesaForm.patchValue(res);
        this.sharedService.saveShow(mensagem, 'Sucesso!');
      },
      error: (erro) => {
        console.error(erro);
        this.sharedService.warningShow('Não foi possível salvar a despesa', 'Verifique e tente novamente.');
      },
    });
  }
}
