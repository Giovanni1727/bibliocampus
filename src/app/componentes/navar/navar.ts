import { Component, inject } from '@angular/core';
import { PrestamoService } from '../../servicios/prestamo-service';

@Component({
  imports: [],
  selector: 'app-navar',
  styleUrl: './navar.css',
  templateUrl: './navar.html',
})
export class Navar {
  protected prestamos= inject(PrestamoService);
  nombre: string = "Giovanni";
  rol:string = "ESTUDIANTE";
}
