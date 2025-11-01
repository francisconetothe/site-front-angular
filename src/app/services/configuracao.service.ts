import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ConfiguracaoService {

  private apiUrl = 'http://localhost:8000/api/configuracoes';

  constructor(private http: HttpClient) { }

  obterHeader(){
    return this.http.get<{ logo_url: string, titulo_site: string }>(this.apiUrl);
  }

 

}
