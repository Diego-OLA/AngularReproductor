import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Artista } from '../../models/artista.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ArtistaService {

  private api = `${environment.apiUrl}/artistas`;

  constructor(private http: HttpClient) {}

  findAll(): Observable<Artista[]> {
    return this.http.get<Artista[]>(this.api).pipe(
      map(artistas => artistas.map(artista => this.mapearArtista(artista)))
    );
  }

  findById(id: number): Observable<Artista> {
    return this.http.get<Artista>(`${this.api}/${id}`).pipe(
      map(artista => this.mapearArtista(artista))
    );
  }

  save(artista: Artista): Observable<any> {
    return this.http.post(this.api, this.prepararArtista(artista));
  }

  update(id: number, artista: Artista): Observable<any> {
    return this.http.put(`${this.api}/${id}`, this.prepararArtista(artista));
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.api}/${id}`);
  }

  // Prepara el modelo para enviar al API
  private prepararArtista(artista: Artista): any {
    return {
      nombre: artista.nombre,
      generoDTO: artista.generoDTO ? { id: artista.generoDTO.id } : undefined
    };
  }

  // Mapea la respuesta del API al modelo interno
  private mapearArtista(artista: any): Artista {
    return {
      id: artista.id,
      nombre: artista.nombre,
      generoDTO: artista.generoDTO
    };
  }
}