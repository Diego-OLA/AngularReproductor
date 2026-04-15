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
import { CalendarModule } from 'primeng/calendar';
import { DropdownModule } from 'primeng/dropdown';
import { MultiSelectModule } from 'primeng/multiselect';

import { UsuarioService } from '../../../../core/services/usuario.service';
import { GeneroService } from '../../../../core/services/genero.service';
import { Usuario } from '../../../../models/usuario.model';
import { Genero } from '../../../../models/genero.model';

@Component({
  selector: 'app-usuario-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputTextModule,
    ButtonModule,
    CardModule,
    ToastModule,
    CalendarModule,
    DropdownModule,
    MultiSelectModule
  ],
  templateUrl: './usuario-form.component.html',
  providers: [MessageService]
})
export class UsuarioFormComponent implements OnInit, OnDestroy {

  generos: Genero[] = [];
  editando = false;
  id?: number;
  cargando = false;

  tiposCuenta = [
    { label: 'Básica', value: 0 },
    { label: 'Premium', value: 1 }
  ];

  form = this.fb.group({
    nombre: ['', Validators.required],
    apellidos: ['', Validators.required],
    correo: ['', [Validators.required, Validators.email]],
    fechaNacimiento: this.fb.control<Date | null>(null, Validators.required),
    tipoCuenta: this.fb.control<number | null>(null, Validators.required),
    tarjetaCredito: ['', Validators.required],
    generos: this.fb.control<number[]>([], Validators.required)
  });

  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private usuarioService: UsuarioService,
    private generoService: GeneroService,
    private route: ActivatedRoute,
    public router: Router,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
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
          console.error('Error cargando géneros:', error);
        }
      });

    this.id = Number(this.route.snapshot.paramMap.get('id'));

    if (this.id) {
      this.editando = true;

      this.usuarioService.findById(this.id)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (usuario) => {
            this.form.patchValue({
              nombre: usuario.nombre,
              apellidos: usuario.apellidos,
              correo: usuario.correo,
              fechaNacimiento: new Date(usuario.fechaNacimiento),
              tipoCuenta: usuario.tipoCuenta,
              tarjetaCredito: usuario.tarjetaCredito,
              generos: usuario.generos
            });
          },
          error: (error) => {
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: this.getErrorMessage(error)
            });
            console.error('Error cargando usuario:', error);
          }
        });
    }
  }

  guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload: Usuario = {
      nombre: this.form.value.nombre!,
      apellidos: this.form.value.apellidos!,
      correo: this.form.value.correo!,
      fechaNacimiento: this.form.value.fechaNacimiento!.toISOString().split('T')[0],
      tipoCuenta: this.form.value.tipoCuenta!,
      tarjetaCredito: this.form.value.tarjetaCredito!,
      generos: this.form.value.generos!
    };

    const request = this.editando
      ? this.usuarioService.update(this.id!, payload)
      : this.usuarioService.save(payload);

    request.pipe(takeUntil(this.destroy$)).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: this.editando ? 'Usuario actualizado' : 'Usuario creado'
        });
        this.router.navigate(['/usuarios']);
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
