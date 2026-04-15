// features/canciones/cancion.routes.ts
import { Routes } from '@angular/router';
import { CancionListComponent } from './pages/cancion-list/cancion-list.component';
import { CancionFormComponent } from './pages/cancion-form/cancion-form.component';

export const CANCION_ROUTES: Routes = [
  {
    path: '',
    component: CancionListComponent
  },
  {
    path: 'nuevo',
    component: CancionFormComponent
  },
  {
    path: 'editar/:id',
    component: CancionFormComponent
  }
];