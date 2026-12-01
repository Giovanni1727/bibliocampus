import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Libro } from '../modelos/libro';
import { Observable, map, of } from 'rxjs';
import { API_URL } from '../api';

@Injectable({
    providedIn: 'root',
})
export class LibroService {
    private http = inject(HttpClient);

    constructor() {
        console.log('LibroService conectado a la API');
    }

    // GET a Spring Boot y filtrado local
    listar(terminoBusqueda: string = ''): Observable<Libro[]> {
        return this.http.get<Libro[]>(`${API_URL}/libros`).pipe(
            map((libros) => {
                const temp = terminoBusqueda.toLowerCase();
                return libros.filter(libro => 
                    !temp ||
                    libro.titulo.toLowerCase().includes(temp) ||
                    libro.autor.toLowerCase().includes(temp)
                );
            })
        );
    }

    // Simulación temporal para no romper la UI al solicitar un préstamo
    descontarCopia(id: number): Observable<void> {
        console.warn('Falta crear el endpoint @PutMapping en Spring Boot para descontar copias.');
        return of(undefined);
    }
}