// features/usuarios/usuario.routes.ts
import { Routes } from '@angular/router';
import { UsuarioListComponent } from './pages/usuario-list/usuario-list.component';
import { UsuarioFormComponent } from './pages/usuario-form/usuario-form.component';

export const USUARIO_ROUTES: Routes = [
  {
    path: '',
    component: UsuarioListComponent
  },
  {
    path: 'nuevo',
    component: UsuarioFormComponent
  },
  {
    path: 'editar/:id',
    component: UsuarioFormComponent
  }
];