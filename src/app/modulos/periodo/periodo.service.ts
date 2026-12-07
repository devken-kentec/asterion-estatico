import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environments';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Periodo } from '../../domain/periodo.domain';

@Injectable({
  providedIn: 'root'
})
export class PeriodoService {

   private readonly api = `${environment.api}/asterion/api/v1/periodo`;
   private http = inject(HttpClient);

  constructor() { }

  public periodoById(id: number): Observable<Periodo> {
    return this.http.get<Periodo>(`${this.api}/editarPeriodo/${id}`);
  }

  public listarPeriodos(): Observable<Periodo[]> {
    return this.http.get<Periodo[]>(`${this.api}/todosPeriodo`);
  }

  public salvarPerido(post: Periodo): Observable<Periodo> {
      if(post.id && post.id > 0) {
        return this.alterarPeriodo(post);
      } else {
        return this.cadastrarPeriodo(post);
      }
  }

  private cadastrarPeriodo(post: Periodo): Observable<Periodo> {
    return this.http.post<Periodo>(this.api, post);
  }

  private alterarPeriodo(post: Periodo): Observable<Periodo> {
    return this.http.put<Periodo>(`${this.api}`, post);
  }

  public inativarPeriodo(id: number): Observable<Periodo> {
    return this.http.delete<Periodo>(`${this.api}/inativarPeriodo/${id}`);
  }

}