import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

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

  despesaForm!: FormGroup;

  ngOnInit(): void {
    this.despesaForm = this.fb.group({
      id: [''],
      despesa: [''],
      status: ['']
    });
  }
}
