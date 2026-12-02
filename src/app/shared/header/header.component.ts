import { Component, inject } from '@angular/core';
import { SesionService } from '../../services/sesion.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

  private sesion = inject(SesionService);

  nombre = this.sesion.obtenerNombre();
  rol = this.sesion.obtenerRol();

  get rolNombre(): string {
    switch (this.rol) {
      case '3': return 'Administrador';
      case '2': return 'Trabajador';
      case '1': return 'Cliente';
      default: return 'Usuario';
    }
  }

  get inicial(): string {
    return this.nombre.charAt(0).toUpperCase();
  }
}
