import { Artista } from './artista.model';
import { Album } from './album.model';

export interface Cancion {
  id?: number;
  numeroTrack: number;
  nombre: string;
  duracionMinutos: number;
  artistaId?: number;
  albumId?: number;
  artistaDTO?: Artista;
  albumDTO?: Album;
}