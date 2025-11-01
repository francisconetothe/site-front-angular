import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Foto {
  id: number;
  imagem_url: string;
}

@Injectable({
  providedIn: 'root'
})
export class FotosService {

  private apiUrl = 'http://localhost:8000/api/fotos';

  constructor(private http:HttpClient) { }

  getFotos(): Observable<Foto[]> {
    return this.http.get<Foto[]>(this.apiUrl);
  }
}
