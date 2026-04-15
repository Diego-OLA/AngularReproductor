export interface Artista {
  id?: number;
  nombre: string;
  generoDTO: {
    id: number;
    nombre?: string;
  };
}