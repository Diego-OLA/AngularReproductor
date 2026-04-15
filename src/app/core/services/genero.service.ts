// core/services/genero.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Genero } from '../../models/genero.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class GeneroService {

  private api = `${environment.apiUrl}/generos`;

  constructor(private http: HttpClient) {}

  findAll(): Observable<Genero[]> {
    return this.http.get<Genero[]>(this.api);
  }

  findById(id: number): Observable<Genero> {
    return this.http.get<Genero>(`${this.api}/${id}`);
  }

  save(genero: Genero): Observable<any> {
    return this.http.post(this.api, genero);
  }

  update(id: number, genero: Genero): Observable<any> {
    return this.http.put(`${this.api}/${id}`, genero);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.api}/${id}`);
  }
}