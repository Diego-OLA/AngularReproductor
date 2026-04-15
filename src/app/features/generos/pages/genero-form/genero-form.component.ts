import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';

import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { GeneroService } from '../../../../core/services/genero.service';
import { Genero } from '../../../../models/genero.model';

@Component({
  selector: 'app-genero-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputTextModule,
    ButtonModule,
    CardModule,
    ToastModule
  ],
  templateUrl: './genero-form.component.html',
  providers: [MessageService]
})
export class GeneroFormComponent implements OnInit, OnDestroy {

  editando = false;
  id?: number|null;
  cargando = false;

  form = this.fb.group({
    nombre: ['', Validators.required]
  });

  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private generoService: GeneroService,
    private route: ActivatedRoute,
    public router: Router,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    if (this.id) {
      this.editando = true;

      this.generoService.findById(this.id)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (genero) => {
            this.form.patchValue(genero);
          },
          error: (error) => {
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: this.getErrorMessage(error)
            });
            console.error('Error cargando género:', error);
          }
        });
    }
  }

  guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload: Genero = {
      id: this.id!,
      nombre: this.form.value.nombre!
    };
if(this.id === 0){
  payload.id = null;
}
    const request = this.editando
      ? this.generoService.update(this.id!, payload)
      : this.generoService.save(payload);
      

    request.pipe(takeUntil(this.destroy$)).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: this.editando ? 'Género actualizado' : 'Género creado'
        });
        this.router.navigate(['/generos']);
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