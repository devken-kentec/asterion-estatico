import { Component, inject, OnDestroy } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

interface Coordenada {
  latitude: number;
  longitude: number;
  precisao: number;
}

@Component({
  selector: 'app-rota-atual-view',
  imports: [FormsModule, DecimalPipe],
  templateUrl: './rota-atual-view.component.html',
  styleUrl: './rota-atual-view.component.css',
})
export class RotaAtualViewComponent implements OnDestroy {
  private readonly sanitizer = inject(DomSanitizer);
  private observadorLocalizacao: number | null = null;

  destino = '';
  localizacao: Coordenada | null = null;
  mapaUrl: SafeResourceUrl | null = null;
  navegacaoUrl = '';
  mensagem = '';
  erro = '';
  buscandoLocalizacao = false;

  iniciarLocalizacao(): void {
    if (!navigator.geolocation) {
      this.erro = 'Este dispositivo ou navegador não oferece acesso à localização.';
      return;
    }

    this.pararAtualizacao();
    this.erro = '';
    this.mensagem = 'Aguardando a permissão e a localização do dispositivo…';
    this.buscandoLocalizacao = true;

    this.observadorLocalizacao = navigator.geolocation.watchPosition(
      (posicao) => {
        this.localizacao = {
          latitude: posicao.coords.latitude,
          longitude: posicao.coords.longitude,
          precisao: posicao.coords.accuracy,
        };
        this.buscandoLocalizacao = false;
        this.erro = '';
        this.mensagem = 'Localização atualizada. O ponto A acompanha o dispositivo enquanto esta página estiver aberta.';
        this.atualizarRota();
      },
      (falha) => {
        this.buscandoLocalizacao = false;
        this.pararAtualizacao();
        this.erro = this.mensagemErroLocalizacao(falha.code);
        this.mensagem = '';
      },
      { enableHighAccuracy: true, maximumAge: 0, timeout: 20000 },
    );
  }

  calcularRota(): void {
    this.erro = '';
    if (!this.localizacao) {
      this.erro = 'Primeiro, permita o acesso à localização para definir o ponto A.';
      return;
    }
    if (!this.destino.trim()) {
      this.erro = 'Digite o endereço ou local de destino para traçar a rota.';
      return;
    }
    this.atualizarRota();
  }

  atualizarRotaSePronta(): void {
    if (this.localizacao && this.destino.trim()) this.atualizarRota();
  }

  pararAtualizacao(): void {
    if (this.observadorLocalizacao !== null) {
      navigator.geolocation.clearWatch(this.observadorLocalizacao);
      this.observadorLocalizacao = null;
    }
  }

  ngOnDestroy(): void {
    this.pararAtualizacao();
  }

  private atualizarRota(): void {
    if (!this.localizacao || !this.destino.trim()) return;
    const origem = `${this.localizacao.latitude},${this.localizacao.longitude}`;
    const destino = this.destino.trim();
    const parametros = new URLSearchParams({ api: '1', origin: origem, destination: destino, travelmode: 'driving' });
    this.navegacaoUrl = `https://www.google.com/maps/dir/?${parametros.toString()}`;
    const mapa = `https://www.google.com/maps?output=embed&${new URLSearchParams({ saddr: origem, daddr: destino }).toString()}`;
    this.mapaUrl = this.sanitizer.bypassSecurityTrustResourceUrl(mapa);
  }

  private mensagemErroLocalizacao(codigo: number): string {
    if (codigo === 1) return 'O acesso foi negado. Permita a localização nas configurações do navegador e tente novamente.';
    if (codigo === 2) return 'O dispositivo não conseguiu determinar sua posição. Verifique o GPS ou a conexão e tente novamente.';
    if (codigo === 3) return 'A localização demorou para responder. Tente novamente em um local com melhor sinal.';
    return 'Não foi possível obter a localização. Confira a permissão do navegador e tente novamente.';
  }
}
