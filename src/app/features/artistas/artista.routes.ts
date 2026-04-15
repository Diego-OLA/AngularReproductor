import { Routes } from '@angular/router';
import { ArtistaListComponent } from './pages/artista-list/artista-list.component';
import { ArtistaFormComponent } from './pages/artista-form/artista-form.component';

export const ARTISTA_ROUTES: Routes = [
  { path: '', component: ArtistaListComponent },
  { path: 'nuevo', component: ArtistaFormComponent },
  { path: 'editar/:id', component: ArtistaFormComponent }
];