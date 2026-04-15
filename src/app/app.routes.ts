import { Routes } from '@angular/router';

export const routes: Routes = [
   
  {
    path: 'generos',
    loadChildren: () =>
      import('./features/generos/genero.routes').then(m => m.GENERO_ROUTES)
  },
  {
    path: 'artistas',
    loadChildren: () =>
      import('./features/artistas/artista.routes').then(m => m.ARTISTA_ROUTES)
  },
  {
    path: 'albums',
    loadChildren: () =>
      import('./features/albums/album.routes').then(m => m.ALBUM_ROUTES)
  },
  {
    path: 'canciones',
    loadChildren: () =>
      import('./features/canciones/cancion.routes').then(m => m.CANCION_ROUTES)
  },
  {
    path: 'usuarios',
    loadChildren: () =>
      import('./features/usuarios/usuario.routes').then(m => m.USUARIO_ROUTES)
  },
   {
    path: 'reproductor',
    loadChildren: () =>
      import('./features/reproductor/reproductor.routes').then(m => m.REPRODUCTOR_ROUTES)
  },
];
