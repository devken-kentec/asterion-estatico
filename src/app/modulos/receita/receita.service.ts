import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environments';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DescricaoReceita } from '../../domain/descricao-receita.domain';

@Injectable({
  providedIn: 'root'
})
export class ReceitaService {

  private readonly api = `${environment.api}/asterion/api/v1/descricaoReceita`;
  private http = inject(HttpClient);
  
  constructor() { }

  public listarReceita(): Observable<DescricaoReceita[]> {
    return this.http.get<DescricaoReceita[]>(`${this.api}/receitaAtiva`);
  }

  public receitaById(id: number): Observable<DescricaoReceita> {
    return this.http.get<DescricaoReceita>(`${this.api}/editarReceita/${id}`);
  }

  public inativarReceita(id: number): Observable<DescricaoReceita> {
    return this.http.delete<DescricaoReceita>(`${this.api}/inativarReceita/${id}`);
  }

  public salvarReceita(descricaoReceita: DescricaoReceita): Observable<DescricaoReceita> {
      if(descricaoReceita.id && descricaoReceita.id > 0) {
        return this.alterarReceita(descricaoReceita);
      } else {
        return this.cadastrarReceita(descricaoReceita);
      }
    }

  private cadastrarReceita(descricaoReceita: DescricaoReceita): Observable<DescricaoReceita> {
    return this.http.post<DescricaoReceita>(this.api, descricaoReceita)
  }

  private alterarReceita(descricaoReceita: DescricaoReceita): Observable<DescricaoReceita> {
    return this.http.put<DescricaoReceita>(this.api, descricaoReceita)
  }
}
