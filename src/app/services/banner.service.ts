import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BannerService {
  private apiUrl = 'http://localhost:8000/api/banner';

  constructor(private http: HttpClient) { }

  getBanner(){
    return this.http.get<{imagem_url: string}>(this.apiUrl);
  }
}
