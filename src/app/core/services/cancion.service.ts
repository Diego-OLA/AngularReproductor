// core/services/cancion.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Cancion } from '../../models/cancion.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CancionService {

  private api = `${environment.apiUrl}/canciones`;

  constructor(private http: HttpClient) {}

  findAll(): Observable<Cancion[]> {
    return this.http.get<Cancion[]>(this.api).pipe(
      map(canciones => canciones.map(cancion => this.mapearCancion(cancion)))
    );
  }

  findById(id: number): Observable<Cancion> {
    return this.http.get<Cancion>(`${this.api}/${id}`).pipe(
      map(cancion => this.mapearCancion(cancion))
    );
  }

  findRandom(id: number): Observable<{message: string, cancion: Cancion}> {
    return this.http.get<{message: string, cancion: Cancion}>(`${this.api}/random/${id}`).pipe(
      map(response => ({ message: response.message, cancion: this.mapearCancion(response.cancion) }))
    );
  }

  save(cancion: Cancion): Observable<any> {
    return this.http.post(this.api, this.prepararCancion(cancion));
  }

  update(id: number, cancion: Cancion): Observable<any> {
    return this.http.put(`${this.api}/${id}`, this.prepararCancion(cancion));
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.api}/${id}`);
  }

  // Mapea la respuesta del API al modelo interno
  private mapearCancion(cancion: any): Cancion {
    return {
      id: cancion.id,
      numeroTrack: cancion.numeroTrack,
      nombre: cancion.nombre,
      duracionMinutos: cancion.duracionMinutos,
      artistaId: cancion.artistaDTO?.id,
      albumId: cancion.albumDTO?.id,
      artistaDTO: cancion.artistaDTO,
      albumDTO: cancion.albumDTO
    };
  }

  // Prepara el modelo para enviar al API
  private prepararCancion(cancion: Cancion): any {
    return {
      numeroTrack: cancion.numeroTrack,
      nombre: cancion.nombre,
      duracionMinutos: cancion.duracionMinutos,
      artistaDTO: cancion.artistaDTO ? { id: cancion.artistaDTO.id, nombre: cancion.artistaDTO.nombre } : undefined,
      albumDTO: cancion.albumDTO ? { id: cancion.albumDTO.id, titulo: cancion.albumDTO.titulo } : undefined
    };
  }
}