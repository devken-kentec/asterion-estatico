import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

type CategoriaEmpresa = 'borracharia' | 'farmacia' | 'restaurante' | 'mercado' | 'oficina' | 'todas';

interface Localizacao {
  lat: number;
  lon: number;
}

interface ResultadoGeografico extends Localizacao {
  display_name: string;
  boundingbox: [string, string, string, string];
  geojson?: {
    type: 'Polygon' | 'MultiPolygon';
    coordinates: number[][][] | number[][][][];
  };
}

interface EmpresaOsm {
  type: string;
  id: number;
  lat?: number;
  lon?: number;
  center?: Localizacao;
  tags?: Record<string, string>;
}

interface Empresa {
  id: string;
  nome: string;
  categoria: string;
  endereco: string;
  latitude: number;
  longitude: number;
  link: string;
}

@Component({
  selector: 'app-empresas-bairro-view',
  imports: [FormsModule],
  templateUrl: './empresas-bairro-view.component.html',
  styleUrl: './empresas-bairro-view.component.css',
})
export class EmpresasBairroViewComponent {
  bairro = '';
  cidade = '';
  categoria: CategoriaEmpresa = 'borracharia';
  empresas: Empresa[] = [];
  bairroEncontrado = '';
  carregando = false;
  erro = '';
  pesquisou = false;

  async buscarEmpresas(): Promise<void> {
    const bairro = this.bairro.trim();
    const cidade = this.cidade.trim();
    if (!bairro || !cidade) {
      this.erro = 'Informe o bairro e a cidade para localizar a região correta.';
      return;
    }

    this.carregando = true;
    this.erro = '';
    this.empresas = [];
    this.pesquisou = false;

    try {
      const localizacao = await this.localizarBairro(bairro, cidade);
      this.bairroEncontrado = localizacao.display_name;
      const dados = await this.consultarEmpresas(localizacao);
      this.empresas = dados.elements
        .filter((item) => item.tags?.['name'] && this.estaDentroDoBairro(item, localizacao))
        .map((item) => this.converterEmpresa(item))
        .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
      this.pesquisou = true;
    } catch (error) {
      this.erro = error instanceof Error ? error.message : 'Não foi possível concluir a busca. Tente novamente.';
    } finally {
      this.carregando = false;
    }
  }

  private async localizarBairro(bairro: string, cidade: string): Promise<ResultadoGeografico> {
    const params = new URLSearchParams({
      q: `${bairro}, ${cidade}, Brasil`,
      format: 'jsonv2',
      limit: '1',
      addressdetails: '1',
      polygon_geojson: '1',
      countrycodes: 'br',
      'accept-language': 'pt-BR',
    });
    const resposta = await fetch(`https://nominatim.openstreetmap.org/search?${params.toString()}`);
    if (!resposta.ok) throw new Error('O serviço de localização está indisponível no momento. Tente novamente mais tarde.');
    const resultados = await resposta.json() as ResultadoGeografico[];
    if (!resultados.length) throw new Error('Não encontrei esse bairro. Confira o nome e a cidade informada.');
    return resultados[0];
  }

  private async consultarEmpresas(localizacao: ResultadoGeografico): Promise<{ elements: EmpresaOsm[] }> {
    const [sul, norte, oeste, leste] = localizacao.boundingbox.map(Number);
    const bbox = `${sul},${oeste},${norte},${leste}`;
    const filtros = this.filtrosDaCategoria();
    const consultas = filtros.map((filtro) => `nwr${filtro}(${bbox});`).join('\n');
    const query = `[out:json][timeout:25];(${consultas});out center tags;`;
    const resposta = await fetch(`https://overpass-api.de/api/interpreter?data=${encodeURIComponent(query)}`);
    if (!resposta.ok) throw new Error('O serviço de empresas está congestionado. Aguarde um pouco e tente novamente.');
    return await resposta.json() as { elements: EmpresaOsm[] };
  }

  private filtrosDaCategoria(): string[] {
    const filtros: Record<CategoriaEmpresa, string[]> = {
      borracharia: ['["shop"="tyres"]', '["craft"="tyre_repair"]'],
      farmacia: ['["amenity"="pharmacy"]'],
      restaurante: ['["amenity"~"^(restaurant|fast_food|cafe)$"]'],
      mercado: ['["shop"~"^(supermarket|convenience)$"]'],
      oficina: ['["shop"="car_repair"]', '["craft"="car_repair"]'],
      todas: ['["shop"]', '["amenity"~"^(restaurant|fast_food|cafe|pharmacy|bank|fuel)$"]', '["craft"]'],
    };
    return filtros[this.categoria];
  }

  private estaDentroDoBairro(item: EmpresaOsm, bairro: ResultadoGeografico): boolean {
    const ponto = item.lat !== undefined && item.lon !== undefined ? { lat: item.lat, lon: item.lon } : item.center;
    if (!ponto) return false;
    if (!bairro.geojson) return true;
    const poligonos = bairro.geojson.type === 'Polygon'
      ? [bairro.geojson.coordinates as number[][][]]
      : bairro.geojson.coordinates as number[][][][];
    return poligonos.some((poligono) => this.pontoNoPoligono(ponto, poligono));
  }

  private pontoNoPoligono(ponto: Localizacao, anéis: number[][][]): boolean {
    const dentroDoAnel = (anel: number[][]): boolean => {
      let dentro = false;
      for (let i = 0, j = anel.length - 1; i < anel.length; j = i++) {
        const [xi, yi] = anel[i];
        const [xj, yj] = anel[j];
        const cruza = (yi > ponto.lat) !== (yj > ponto.lat)
          && ponto.lon < ((xj - xi) * (ponto.lat - yi)) / ((yj - yi) || Number.EPSILON) + xi;
        if (cruza) dentro = !dentro;
      }
      return dentro;
    };

    return dentroDoAnel(anéis[0]) && !anéis.slice(1).some((anel) => dentroDoAnel(anel));
  }

  private converterEmpresa(item: EmpresaOsm): Empresa {
    const tags = item.tags ?? {};
    const localizacao = item.lat !== undefined && item.lon !== undefined ? { lat: item.lat, lon: item.lon } : item.center!;
    const partesEndereco = [
      tags['addr:street'],
      tags['addr:housenumber'],
      tags['addr:suburb'],
    ].filter(Boolean);
    const categoria = tags['shop'] ?? tags['amenity'] ?? tags['craft'] ?? 'empresa';
    const endereco = partesEndereco.join(', ') || 'Endereço não informado no mapa';

    return {
      id: `${item.type}-${item.id}`,
      nome: tags['name']!,
      categoria: this.nomeCategoria(categoria),
      endereco,
      latitude: localizacao.lat,
      longitude: localizacao.lon,
      link: `https://www.openstreetmap.org/${item.type}/${item.id}`,
    };
  }

  private nomeCategoria(valor: string): string {
    const nomes: Record<string, string> = {
      tyres: 'Borracharia', tyre_repair: 'Borracharia', pharmacy: 'Farmácia',
      restaurant: 'Restaurante', fast_food: 'Lanchonete', cafe: 'Cafeteria',
      supermarket: 'Supermercado', convenience: 'Mercado', car_repair: 'Oficina',
    };
    return nomes[valor] ?? valor.replaceAll('_', ' ');
  }
}
