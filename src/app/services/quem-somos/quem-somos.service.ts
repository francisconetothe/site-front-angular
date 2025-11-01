import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class QuemSomosService {

  private apiUrl = 'http://localhost:8000/api/quem-somos';

  constructor(private http: HttpClient) { }

  getInfo(){
    return this.http.get<{titulo:string; texto:string}>(this.apiUrl);
  }
}
