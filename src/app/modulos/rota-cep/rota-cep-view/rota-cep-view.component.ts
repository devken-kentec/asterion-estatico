import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-rota-cep-view',
  imports: [FormsModule],
  templateUrl: './rota-cep-view.component.html',
  styleUrl: './rota-cep-view.component.css',
})
export class RotaCepViewComponent {
  private readonly sanitizer = inject(DomSanitizer);

  cepOrigem = '';
  cepDestino = '';
  erro = '';
  mapaUrl: SafeResourceUrl | null = null;
  navegacaoUrl = '';

  calcularRota(): void {
    const origem = this.cepOrigem.replace(/\D/g, '');
    const destino = this.cepDestino.replace(/\D/g, '');

    if (origem.length !== 8 || destino.length !== 8) {
      this.erro = 'Informe os dois CEPs com 8 números.';
      this.mapaUrl = null;
      this.navegacaoUrl = '';
      return;
    }

    const enderecoOrigem = `${origem.slice(0, 5)}-${origem.slice(5)}, Brasil`;
    const enderecoDestino = `${destino.slice(0, 5)}-${destino.slice(5)}, Brasil`;
    const parametros = new URLSearchParams({
      api: '1',
      origin: enderecoOrigem,
      destination: enderecoDestino,
      travelmode: 'driving',
    });

    this.navegacaoUrl = `https://www.google.com/maps/dir/?${parametros.toString()}`;
    const mapa = `https://www.google.com/maps?output=embed&${new URLSearchParams({ saddr: enderecoOrigem, daddr: enderecoDestino }).toString()}`;
    this.mapaUrl = this.sanitizer.bypassSecurityTrustResourceUrl(mapa);
    this.erro = '';
  }

  limpar(): void {
    this.cepOrigem = '';
    this.cepDestino = '';
    this.erro = '';
    this.mapaUrl = null;
    this.navegacaoUrl = '';
  }
}
