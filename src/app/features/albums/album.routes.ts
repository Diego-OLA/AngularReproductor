// features/albumes/album.routes.ts
import { Routes } from '@angular/router';
import { AlbumListComponent } from './pages/album-list/album-list.component';
import { AlbumsFormComponent } from './pages/album-form/albums-form.component';

export const ALBUM_ROUTES: Routes = [
  {
    path: '',
    component: AlbumListComponent
  },
  {
    path: 'nuevo',
    component: AlbumsFormComponent
  },
  {
    path: 'editar/:id',
    component: AlbumsFormComponent
  }
];