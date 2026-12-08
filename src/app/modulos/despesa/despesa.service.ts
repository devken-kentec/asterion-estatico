import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environments';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DescricaoDespesa } from '../../domain/descricao-despesa.domain';

@Injectable({
  providedIn: 'root'
})
export class DespesaService {

  private readonly api = `${environment.api}/asterion/api/v1/descricaoDespesa`;
  private http = inject(HttpClient);

  constructor() { }

    public listarDespesa(): Observable<DescricaoDespesa[]> {
      return this.http.get<DescricaoDespesa[]>(`${this.api}/despesaAtiva`);
    }

    public despesaById(id: number): Observable<DescricaoDespesa> {
      return this.http.get<DescricaoDespesa>(`${this.api}/editarDespesa/${id}`);
    }

    public salvarDespesa(descricaoDespesa: DescricaoDespesa): Observable<DescricaoDespesa> {
      if (descricaoDespesa.id && descricaoDespesa.id > 0) {
        return this.http.put<DescricaoDespesa>(this.api, descricaoDespesa);
      }
      return this.http.post<DescricaoDespesa>(this.api, descricaoDespesa);
    }

    public inativarDespesa(id: number): Observable<DescricaoDespesa> {
      return this.http.delete<DescricaoDespesa>(`${this.api}/inativarDespesa/${id}`);
    }
}
