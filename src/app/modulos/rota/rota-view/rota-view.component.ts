import { Component, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-rota-view',
  imports: [FormsModule],
  templateUrl: './rota-view.component.html',
  styleUrl: './rota-view.component.css',
})
export class RotaViewComponent {
  private readonly sanitizer = inject(DomSanitizer);

  origem = '';
  destino = '';
  rotaCalculada = false;
  mapaUrl: SafeResourceUrl | null = null;
  navegacaoUrl = '';

  calcularRota(): void {
    const origem = this.origem.trim();
    const destino = this.destino.trim();

    if (!origem || !destino) {
      this.rotaCalculada = false;
      return;
    }

    const parametros = new URLSearchParams({
      api: '1',
      origin: origem,
      destination: destino,
      travelmode: 'driving',
    });

    this.navegacaoUrl = `https://www.google.com/maps/dir/?${parametros.toString()}`;
    const mapaUrl = `https://www.google.com/maps?output=embed&${new URLSearchParams({ saddr: origem, daddr: destino }).toString()}`;
    this.mapaUrl = this.sanitizer.bypassSecurityTrustResourceUrl(mapaUrl);
    this.rotaCalculada = true;
  }

  limparRota(): void {
    this.origem = '';
    this.destino = '';
    this.rotaCalculada = false;
    this.mapaUrl = '';
    this.navegacaoUrl = '';
  }
}
