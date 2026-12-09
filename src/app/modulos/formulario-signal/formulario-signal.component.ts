import { Component, signal } from '@angular/core';
import { email, form, FormField, required } from '@angular/forms/signals';

interface ContatoFormModel {
  nome: string;
  email: string;
  mensagem: string;
}

@Component({
  selector: 'app-formulario-signal',
  imports: [FormField],
  templateUrl: './formulario-signal.component.html',
  styleUrl: './formulario-signal.component.css',
})
export class FormularioSignalComponent {
  readonly modelo = signal<ContatoFormModel>({
    nome: '',
    email: '',
    mensagem: '',
  });

  readonly formulario = form(this.modelo, (campos) => {
    required(campos.nome);
    required(campos.email);
    email(campos.email);
    required(campos.mensagem);
  });

  readonly enviado = signal(false);

  enviar(event: Event): void {
    event.preventDefault();
    this.enviado.set(false);

    if (!this.formulario().valid()) return;

    console.log(this.formulario().controlValue())
    console.log(this.modelo())

    // Exemplo local: substitua este ponto por uma chamada de serviço quando integrar uma API.
    this.enviado.set(true);
    this.modelo.set({ nome: '', email: '', mensagem: '' });
  }
}
