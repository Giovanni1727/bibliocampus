import { Component, signal,computed, inject } from '@angular/core';
import { LibroCard } from '../libro-card/libro-card';
import { LIBROS } from '../../data/libros';
import { Libro } from '../../modelos/libro';
import { LibroService } from '../../servicios/libro-service';
import { PrestamoService } from '../../servicios/prestamo-service';

@Component({
  imports: [LibroCard],
  selector: 'app-libro-lista',
  styleUrl: './libro-lista.css',
  templateUrl: './libro-lista.html',
})
export class LibroLista {
  private libroService = inject(LibroService);
  private prestamoService = inject (PrestamoService);
  
  protected libros = signal<Libro[]>([]);
  protected terminoBusqueda = signal('');
  protected borrador = signal('');
  protected cargando = signal(false);
  protected mensaje =signal<string|null>(null);

  constructor(){
    this.cargar();
  }

  //Pide los libros al servicio

  private cargar(): void {
  this.cargando.set(true);
  this.libroService.listar(this.terminoBusqueda()).subscribe({
    next: (librosServicio) => {
      this.libros.set(librosServicio);
      this.cargando.set(false);
    },
    error: (err) => {
      console.error('Error al cargar libros:', err);
      this.cargando.set(false);
    }
  });
  }
  protected alEscribir(evento:Event ):void{
   this.borrador.set((evento.target as HTMLInputElement).value);
  }

  protected alBuscar():void{
    this.terminoBusqueda.set(this.borrador().trim());
    this.cargar();
  }

  protected alSolicitar(libro: Libro): void {
  this.prestamoService.solicitar(libro).subscribe({
    next: () => {
      this.mensaje.set(`Solicitaste "${libro.titulo}"`);
      this.libros.update((lista) =>
        lista.map((item) =>
          item.id === libro.id && item.copiasDisponibles > 0
            ? { ...item, copiasDisponibles: item.copiasDisponibles - 1 }
            : item
        )
      );
    },
    error: (err) => {
      console.error('Error al solicitar préstamo:', err);
    }
  });
}



}

