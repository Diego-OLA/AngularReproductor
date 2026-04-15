export interface Usuario {
  id?: number;
  nombre: string;
  apellidos: string;
  correo: string;
  fechaNacimiento: string; // formato YYYY-MM-DD
  tipoCuenta: number; // 0 = Básica, 1 = Premium
  tarjetaCredito: string;
  generos: number[]; // ids 
}