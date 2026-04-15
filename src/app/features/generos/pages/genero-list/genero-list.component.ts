import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { GeneroService } from '../../../../core/services/genero.service';
import { Genero } from '../../../../models/genero.model';

@Component({
  selector: 'app-genero-list',
  standalone: true,
  imports: [CommonModule, RouterLink, TableModule, ButtonModule, CardModule, InputTextModule],
  templateUrl: './genero-list.component.html'
})
export class GeneroListComponent implements OnInit {

  generos: Genero[] = [];

  constructor(private generoService: GeneroService) {}

  ngOnInit(): void {
    this.cargarGeneros();
  }

  cargarGeneros(): void {
    this.generoService.findAll().subscribe({
      next: data => this.generos = data,
      error: err => console.error(err)
    });
  }
}