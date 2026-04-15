import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { forkJoin, Subject, takeUntil } from 'rxjs';

import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { DropdownModule } from 'primeng/dropdown';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { CancionService } from '../../../../core/services/cancion.service';
import { ArtistaService } from '../../../../core/services/artista.service';
import { AlbumService } from '../../../../core/services/album.service';
import { Cancion } from '../../../../models/cancion.model';
import { Artista } from '../../../../models/artista.model';
import { Album } from '../../../../models/album.model';

@Component({
  selector: 'app-cancion-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputTextModule,
    InputNumberModule,
    DropdownModule,
    ButtonModule,
    CardModule,
    ToastModule
  ],
  templateUrl: './cancion-form.component.html',
  providers: [MessageService]
})
export class CancionFormComponent implements OnInit, OnDestroy {

  artistas: Artista[] = [];
  albumes: Album[] = [];
  editando = false;
  id?: number;
  cargando = false;

  form = this.fb.group({
    numeroTrack: this.fb.control<number | null>(null, Validators.required),
    nombre: this.fb.control<string>('', Validators.required),
    duracionMinutos: this.fb.control<number | null>(null, Validators.required),
    artistaId: this.fb.control<number | null>(null, Validators.required),
    albumId: this.fb.control<number | null>(null)
  });

  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private cancionService: CancionService,
    private artistaService: ArtistaService,
    private albumService: AlbumService,
    private route: ActivatedRoute,
    public router: Router,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.cargando = true;
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    if (this.id) {
      this.editando = true;
      // Cargar artistas, álbumes y datos de la canción en paralelo
      forkJoin({
        artistas: this.artistaService.findAll(),
        albumes: this.albumService.findAll(),
        cancion: this.cancionService.findById(this.id)
      })
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          this.artistas = data.artistas;
          this.albumes = data.albumes;
          this.form.patchValue({
            numeroTrack: data.cancion.numeroTrack,
            nombre: data.cancion.nombre,
            duracionMinutos: data.cancion.duracionMinutos,
            artistaId: data.cancion.artistaId,
            albumId: data.cancion.albumId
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
      // Solo cargar artistas y álbumes para crear nueva canción
      forkJoin({
        artistas: this.artistaService.findAll(),
        albumes: this.albumService.findAll()
      })
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          this.artistas = data.artistas;
          this.albumes = data.albumes;
          this.cargando = false;
        },
        error: (error) => {
          this.cargando = false;
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: this.getErrorMessage(error)
          });
          console.error('Error cargando listas:', error);
        }
      });
    }
  }

  guardar(): void {
    if (this.form.invalid) return;

    // Buscar el artista seleccionado para incluir el objeto completo
    const artistaSeleccionado = this.artistas.find(a => a.id === this.form.value.artistaId);
    const albumSeleccionado = this.albumes.find(a => a.id === this.form.value.albumId);

    const payload: Cancion = {
      numeroTrack: this.form.value.numeroTrack!,
      nombre: this.form.value.nombre!,
      duracionMinutos: this.form.value.duracionMinutos!,
      artistaId: this.form.value.artistaId!,
      albumId: this.form.value.albumId || undefined,
      artistaDTO: artistaSeleccionado,
      albumDTO: albumSeleccionado
    };

    const request = this.editando
      ? this.cancionService.update(this.id!, payload)
      : this.cancionService.save(payload);

    request.pipe(takeUntil(this.destroy$)).subscribe({
      next: (response) => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: response?.message || (this.editando ? 'Canción actualizada' : 'Canción creada')
        });
        this.router.navigate(['/canciones']);
      },
      error: (error) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: error?.message || error.getErrorMessage(error) || 'Error desconocido'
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