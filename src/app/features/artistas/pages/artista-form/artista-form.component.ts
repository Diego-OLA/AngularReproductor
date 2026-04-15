import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';

import { InputTextModule } from 'primeng/inputtext';
import { DropdownModule } from 'primeng/dropdown';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { ArtistaService } from '../../../../core/services/artista.service';
import { GeneroService } from '../../../../core/services/genero.service';
import { Genero } from '../../../../models/genero.model';
import { Artista } from '../../../../models/artista.model';

@Component({
  selector: 'app-artista-form',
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
  templateUrl: './artista-form.component.html',
  providers: [MessageService]
})
export class ArtistaFormComponent implements OnInit, OnDestroy {

  generos: Genero[] = [];
  editando = false;
  id?: number;
  cargando = false;

  form = this.fb.group({
    nombre: ['', Validators.required],
    generoId: this.fb.control<number | null>(null, Validators.required)
  });

  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private artistaService: ArtistaService,
    private generoService: GeneroService,
    private route: ActivatedRoute,
    public router: Router,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.cargarGeneros();
    this.cargarArtistaSiEsEdicion();
  }

  // =========================
  // CARGAR GÉNEROS
  // =========================
  private cargarGeneros(): void {
    this.cargando = true;

    this.generoService.findAll()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          this.generos = data;
          this.cargando = false;
        },
        error: (error) => {
          this.cargando = false;
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: this.getErrorMessage(error)
          });
        }
      });
  }

  // =========================
  // CARGAR ARTISTA (EDICIÓN)
  // =========================
  private cargarArtistaSiEsEdicion(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    if (!this.id) return;

    this.editando = true;

    this.artistaService.findById(this.id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (artista) => {
          this.form.patchValue({
            nombre: artista.nombre,
            generoId: artista.generoDTO?.id ?? null
          });
        },
        error: (error) => {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: this.getErrorMessage(error)
          });
        }
      });
  }

  // =========================
  // GUARDAR
  // =========================
  guardar(): void {
    if (this.form.invalid) return;

    const generoId = this.form.value.generoId;

    if (!generoId) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Validación',
        detail: 'Debe seleccionar un género'
      });
      return;
    }

    const payload: Artista = {
      id: this.id!,
      nombre: this.form.value.nombre!,
      generoDTO: {
        id: generoId
      }
    };

    const request = this.editando
      ? this.artistaService.update(this.id!, payload)
      : this.artistaService.save(payload);

    request.pipe(takeUntil(this.destroy$)).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: this.editando ? 'Artista actualizado' : 'Artista creado'
        });
        this.router.navigate(['/artistas']);
      },
      error: (error) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: this.getErrorMessage(error)
        });
      }
    });
  }

  // =========================
  // ERROR HANDLER
  // =========================
  private getErrorMessage(error: any): string {
    return error?.error?.message || 'Error desconocido';
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}