import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HeaderService {
  private apiUrl = 'http://127.0.0.1:8000/api/header';

  constructor(private http: HttpClient) { }

  getLogo(): Observable<{ logo_url: string }> {
    return this.http.get<{ logo_url: string }>(this.apiUrl);
  }
}
