import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environments';
import { Observable } from 'rxjs';
import { HttpClient, HttpParams } from '@angular/common/http';
import { MovimentoFinanceiroDespesa, MovimentoFinanceiroReceita } from '../../domain/movimento-financeiro.domain';

@Injectable({
  providedIn: 'root'
})
export class MovimentoFinanceiroService {

  private readonly api = `${environment.api}/asterion/api/v1/movimentoFinanceiro`;
  private http = inject(HttpClient);

  constructor() { }

  public listarMovimentoFinanceiroReceita(): Observable<MovimentoFinanceiroReceita[]> {
    return this.http.get<MovimentoFinanceiroReceita[]>(`${this.api}/listarReceita`);
  }

  public gravarMovimentoFinanceiroReceita(movimentoFinanceiro: MovimentoFinanceiroReceita): Observable<MovimentoFinanceiroReceita> {
    return this.http.post<MovimentoFinanceiroReceita>(`${this.api}/receita`, movimentoFinanceiro);
  }    
  
  public alterarMovimentoFinanceiroReceita(movimentoFinanceiro: MovimentoFinanceiroReceita): Observable<MovimentoFinanceiroReceita> {
    return this.http.put<MovimentoFinanceiroReceita>(`${this.api}/receita`, movimentoFinanceiro);
  } 

  public salvarReceita(movimentoFinanceiro: MovimentoFinanceiroReceita){
    if( movimentoFinanceiro.id !== null && movimentoFinanceiro.id > 0){
      console.log('Alterando Movimento Financeiro: ');
      return this.alterarMovimentoFinanceiroReceita(movimentoFinanceiro);
     
    } else {
      console.log('Gravando Movimento Financeiro: ');
      return this.gravarMovimentoFinanceiroReceita(movimentoFinanceiro);
    }
  }

  public buscaAvancada(dataInicial: string, dataFinal: string): Observable<MovimentoFinanceiroReceita[]> {

    const httpParams = new HttpParams()
    .set("dataInicial", dataInicial)
    .set("dataFinal", dataFinal);

    const url = this.api + "/buscarReceita?" + httpParams;

    return this.http.get<MovimentoFinanceiroReceita[]>(url);
  }

  
}
