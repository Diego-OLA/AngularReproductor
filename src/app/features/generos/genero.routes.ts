// features/generos/genero.routes.ts
import { Routes } from '@angular/router';
import { GeneroListComponent } from './pages/genero-list/genero-list.component';
import { GeneroFormComponent } from './pages/genero-form/genero-form.component';

export const GENERO_ROUTES: Routes = [
  {
    path: '',
    component: GeneroListComponent
  },
  {
    path: 'nuevo',
    component: GeneroFormComponent
  },
  {
    path: 'editar/:id',
    component: GeneroFormComponent
  }
];