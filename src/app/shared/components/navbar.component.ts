import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MenubarModule } from 'primeng/menubar';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, MenubarModule],
  templateUrl: './navbar.component.html'
})
export class NavbarComponent {
   items = [
    { label: 'Álbumes', icon: 'pi pi-music', routerLink: '/albums' },
    { label: 'Usuarios', icon: 'pi pi-users', routerLink: '/usuarios' },
    { label: 'Canciones', icon: 'pi pi-play', routerLink: '/canciones' },
    { label: 'Artistas', icon: 'pi pi-user', routerLink: '/artistas' },
    { label: 'Géneros', icon: 'pi pi-list', routerLink: '/generos' },
     { label: 'Reproductor', icon: 'pi pi-list', routerLink: '' }
  ];
}