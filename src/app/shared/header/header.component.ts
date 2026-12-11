import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SesionService } from '../../services/sesion.service';
import { NotificacionService } from '../../services/notificacion.service';
import { Notificacion } from '../../interfaces/notificacion';
import { Component, inject } from '@angular/core';
import { SesionService } from '../../services/sesion.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit {

  private sesion = inject(SesionService);
  private notificacionService = inject(NotificacionService);
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

  private sesion = inject(SesionService);

  nombre = this.sesion.obtenerNombre();
  rol = this.sesion.obtenerRol();

  notificaciones: Notificacion[] = [];
  cantidadNoLeidas = 0;
  mostrarNotificaciones = false;
  cargandoNotificaciones = false;

  private obtenerUsuarioId(): number | null {
    const token = sessionStorage.getItem('access_token');

    if (!token) return null;

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const id = Number(payload.usuarioId);

      return Number.isFinite(id) && id > 0 ? id : null;
    } catch {
      return null;
    }
  }

  ngOnInit(): void {
    this.cargarNotificaciones();
  }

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

  cargarNotificaciones(): void {
    const usuarioId = this.obtenerUsuarioId();

    if (!usuarioId) {
      console.error('No se encontró el usuarioId en el token JWT.');
      return;
    }

    this.cargandoNotificaciones = true;

    this.notificacionService.obtenerPorUsuario(usuarioId).subscribe({
      next: (respuesta) => {
        this.notificaciones = respuesta;
        this.actualizarContador();
        this.cargandoNotificaciones = false;
      },
      error: (error) => {
        console.error('Error al cargar notificaciones:', error);
        this.cargandoNotificaciones = false;
      }
    });
  }

  actualizarContador(): void {
    this.cantidadNoLeidas = this.notificaciones.filter(
      notificacion => !notificacion.leida
    ).length;
  }

  alternarNotificaciones(): void {
    this.mostrarNotificaciones = !this.mostrarNotificaciones;

    if (this.mostrarNotificaciones) {
      this.cargarNotificaciones();
    }
  }

  marcarComoLeida(notificacion: Notificacion): void {
    if (notificacion.leida) return;

    this.notificacionService.marcarComoLeida(notificacion.id).subscribe({
      next: (actualizada) => {
        const indice = this.notificaciones.findIndex(
          item => item.id === actualizada.id
        );

        if (indice !== -1) {
          this.notificaciones[indice] = actualizada;
        }

        this.actualizarContador();
      },
      error: (error) => {
        console.error('Error al marcar la notificación:', error);
      }
    });
  }

  marcarTodasComoLeidas(): void {
    const pendientes = this.notificaciones.filter(item => !item.leida);

    pendientes.forEach(notificacion => {
      this.marcarComoLeida(notificacion);
    });
  }
}
