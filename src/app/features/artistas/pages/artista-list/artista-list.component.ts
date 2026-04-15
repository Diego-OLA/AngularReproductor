import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { ArtistaService } from '../../../../core/services/artista.service';
import { Artista } from '../../../../models/artista.model';
import { Genero } from '../../../../models/genero.model';
import { GeneroService } from '../../../../core/services/genero.service';

@Component({
  selector: 'app-artista-list',
  standalone: true,
  imports: [CommonModule, RouterLink, TableModule, ButtonModule, CardModule, InputTextModule],
  templateUrl: './artista-list.component.html'
})
export class ArtistaListComponent implements OnInit {

  artistas: Artista[] = [];
  generos: Genero[] = [];
 generoMap: Map<number|null, string> = new Map<number, string>();

  constructor(private artistaService: ArtistaService,  private generoService: GeneroService,) {}

  ngOnInit(): void {
    this.artistaService.findAll().subscribe({
      next: data => this.artistas = data,
      error: err => console.error(err)
    });

    this.generoService.findAll().subscribe({
  next: (data: Genero[]) => {

    this.generos = data;

    this.generoMap = new Map<number|null, string>(
      data.map((g: Genero) => [g.id, g.nombre])
    );
  },
  error: err => console.error(err)
});
    console.log(this.generos);
  }
}