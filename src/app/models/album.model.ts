import { Artista } from "./artista.model";  
export interface Album {
  id?: number;
  titulo: string;
  artistaId?: number;
  artistaDTO?: Artista;
}