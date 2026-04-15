import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { CancionService } from '../../../../core/services/cancion.service';
import { Cancion } from '../../../../models/cancion.model';

@Component({
  selector: 'app-cancion-list',
  standalone: true,
  imports: [CommonModule, RouterLink, TableModule, ButtonModule, CardModule, InputTextModule],
  templateUrl: './cancion-list.component.html'
})
export class CancionListComponent implements OnInit {

  canciones: Cancion[] = [];

  constructor(
    private cancionService: CancionService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cancionService.findAll().subscribe({
      next: data => this.canciones = data,
      error: err => console.error(err)
    });
  }

  editarCancion(cancion: Cancion): void {
    this.router.navigate(['/canciones/editar', cancion.id], {
      state: { cancion }
    });
  }
}