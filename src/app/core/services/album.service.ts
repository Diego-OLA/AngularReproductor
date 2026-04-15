// core/services/album.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Album } from '../../models/album.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AlbumService {

  private api = `${environment.apiUrl}/albums`;

  constructor(private http: HttpClient) {}

  findAll(): Observable<Album[]> {
    return this.http.get<Album[]>(this.api).pipe(
      map(albums => albums.map(album => this.mapearAlbum(album)))
    );
  }

  findById(id: number): Observable<Album> {
    return this.http.get<Album>(`${this.api}/${id}`).pipe(
      map(album => this.mapearAlbum(album))
    );
  }

  save(album: Album): Observable<any> {
    return this.http.post(this.api, this.prepararAlbum(album));
  }

  update(id: number, album: Album): Observable<any> {
    return this.http.put(`${this.api}/${id}`, this.prepararAlbum(album));
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.api}/${id}`);
  }

  // Mapea la respuesta del API al modelo interno
  private mapearAlbum(album: any): Album {
    return {
      id: album.id,
      titulo: album.titulo,
      artistaId: album.artistaDTO?.id,
      artistaDTO: album.artistaDTO
    };
  }

  // Prepara el modelo para enviar al API
  private prepararAlbum(album: Album): any {
    return {
      titulo: album.titulo,
      artistaDTO: album.artistaDTO ? { id: album.artistaDTO.id } : undefined
    };
  }
}