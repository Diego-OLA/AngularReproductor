import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { DropdownModule } from 'primeng/dropdown';
import { CancionService } from '../../core/services/cancion.service';
import { UsuarioService } from '../../core/services/usuario.service';
import { Cancion } from '../../models/cancion.model';
import { Usuario } from '../../models/usuario.model';
import { Router } from '@angular/router';
        
@Component(
    {
        selector:'app-reproductor',
        templateUrl: 'reproductor.component.html',
        standalone: true,
        imports: [CommonModule, FormsModule, CardModule, ButtonModule, DropdownModule]
    }
)
export class ReproductorComponent implements OnInit {
  cancion?: Cancion;
  mensaje = '';
  cargando = false;
  usuarios: Usuario[] = [];
  usuarioSeleccionado?: Usuario;

  constructor(private cancionService: CancionService, private usuarioService: UsuarioService ,  public router: Router,) {}

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  cargarUsuarios(): void {
    this.usuarioService.findAll().subscribe({
      next: (usuarios) => {
        this.usuarios = usuarios;
        if (this.usuarios.length > 0) {
          this.usuarioSeleccionado = this.usuarios[0]; // Seleccionar el primero por defecto
        }
      },
      error: () => {
        this.mensaje = 'Error al cargar usuarios';
      }
    });
  }

  cargarCancionRandom(): void {
    if (!this.usuarioSeleccionado) {
      this.mensaje = 'Selecciona un usuario primero';
      return;
    }
    this.cargando = true;
    this.cancionService.findRandom(this.usuarioSeleccionado.id!).subscribe({
      next: (response) => {
        this.cancion = response.cancion;
        this.mensaje = response.message;
        this.cargando = false;
      },
      error: () => {
        this.mensaje = 'Error al obtener la canción aleatoria';
        this.cargando = false;
      }
    });
  }
}  