import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { AlbumService } from '../../../../core/services/album.service';
import { Album } from '../../../../models/album.model';

@Component({
  selector: 'app-album-list',
  standalone: true,
  imports: [CommonModule, RouterLink, TableModule, ButtonModule, CardModule, InputTextModule],
  templateUrl: './album-list.component.html'
})
export class AlbumListComponent implements OnInit {

  albumes: Album[] = [];

  constructor(private albumService: AlbumService) {}

  ngOnInit(): void {
    this.albumService.findAll().subscribe({
      next: data => this.albumes = data,
      error: err => console.error(err)
    });
  }
}