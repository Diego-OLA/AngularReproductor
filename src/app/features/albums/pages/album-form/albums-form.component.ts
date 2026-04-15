import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { forkJoin, Subject, takeUntil } from 'rxjs';

import { InputTextModule } from 'primeng/inputtext';
import { DropdownModule } from 'primeng/dropdown';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { AlbumService } from '../../../../core/services/album.service';
import { ArtistaService } from '../../../../core/services/artista.service';
import { Artista } from '../../../../models/artista.model';
import { Album } from '../../../../models/album.model';

@Component({
  selector: 'app-album-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputTextModule,
    DropdownModule,
    ButtonModule,
    CardModule,
    ToastModule
  ],
  templateUrl: './albums-form.component.html',
  providers: [MessageService]
})
export class AlbumsFormComponent implements OnInit, OnDestroy {

  artistas: Artista[] = [];
  editando = false;
  id?: number;
  cargando = false;

  form = this.fb.group({
    titulo: ['', Validators.required],
    artistaId: this.fb.control<number | null>(null, Validators.required)
  });

  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private albumService: AlbumService,
    private artistaService: ArtistaService,
    private route: ActivatedRoute,
    public router: Router,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.cargando = true;
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    if (this.id) {
      this.editando = true;
      // Cargar artistas y datos del álbum en paralelo
      forkJoin({
        artistas: this.artistaService.findAll(),
        album: this.albumService.findById(this.id)
      })
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          this.artistas = data.artistas;
          this.form.patchValue({
            titulo: data.album.titulo,
            artistaId: data.album.artistaId
          });
          this.cargando = false;
        },
        error: (error) => {
          this.cargando = false;
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: this.getErrorMessage(error)
          });
          console.error('Error cargando datos:', error);
        }
      });
    } else {
      // Solo cargar artistas para crear nuevo
      this.artistaService.findAll()
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (data) => {
            this.artistas = data;
            this.cargando = false;
          },
          error: (error) => {
            this.cargando = false;
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: this.getErrorMessage(error)
            });
            console.error('Error cargando artistas:', error);
          }
        });
    }
  }

  guardar(): void {
    if (this.form.invalid) return;

    // Buscar el artista seleccionado para incluir el objeto completo
    const artistaSeleccionado = this.artistas.find(a => a.id === this.form.value.artistaId);

    const payload: Album = {
      titulo: this.form.value.titulo!,
      artistaId: this.form.value.artistaId!,
      artistaDTO: artistaSeleccionado
    };

    const request = this.editando
      ? this.albumService.update(this.id!, payload)
      : this.albumService.save(payload);

    request.pipe(takeUntil(this.destroy$)).subscribe({
      next: (response) => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: response?.message || (this.editando ? 'Álbum actualizado' : 'Álbum creado')
        });
        this.router.navigate(['/albumes']);
      },
      error: (error) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: this.getErrorMessage(error)
        });
        console.error('Error guardando:', error);
      }
    });
  }

  private getErrorMessage(error: any): string {
    return error?.error?.message || 'Error desconocido';
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}