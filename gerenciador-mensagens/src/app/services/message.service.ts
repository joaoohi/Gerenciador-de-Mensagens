import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MessageService {

  private apiUrl = 'http://localhost:8080/messages';

  constructor(private http: HttpClient) { }

  listar(filtros?: { chave?: string; canalCategoria?: string }): Observable<any[]> {
    let params = new HttpParams();

    if (filtros?.chave) {
      params = params.set('chave', filtros.chave);
    }

    if (filtros?.canalCategoria) {
      params = params.set('canalCategoria', filtros.canalCategoria);
    }

    return this.http.get<any[]>(this.apiUrl, { params });
  }

  criar(mensagem: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, mensagem);
  }

  inativar(chave: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${chave}`);
  }

  atualizar(chave: string, mensagem: any) {
    return this.http.put(
      `${this.apiUrl}/${chave}`,
      mensagem
    );
  }

  buscar(filtros: { chave?: string; canalCategoria?: string }) {
    return this.http.post<any[]>(
      `${this.apiUrl}/buscar`,
      filtros
    );
  }
}
