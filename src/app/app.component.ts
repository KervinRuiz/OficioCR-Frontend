import { Component, signal } from '@angular/core';
import {
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet
} from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    @if (mostrarNavbar()) {
      <header class="top">
        <a routerLink="/" class="logo" aria-label="OficioCR, inicio">
          Oficio<span>CR</span>
        </a>

        <nav aria-label="Principal">
          @for (l of links; track l.ruta) {
            <a
              [routerLink]="l.ruta"
              routerLinkActive="on"
              [routerLinkActiveOptions]="{ exact: l.ruta === '/' }">
              {{ l.texto }}
            </a>
          }
        </nav>

        <button
          class="icon"
          (click)="alternar()"
          [attr.aria-label]="oscuro() ? 'Usar modo claro' : 'Usar modo oscuro'">
          {{ oscuro() ? '☀' : '☾' }}
        </button>
      </header>
    }

    <main>
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    .top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px 5%;
      background: white;
      border-bottom: 1px solid #e5e7eb;
    }

    .logo {
      font-size: 24px;
      font-weight: 700;
      color: #0D47A1;
      text-decoration: none;
    }

    .logo span {
      color: #FF9800;
    }

    nav {
      display: flex;
      gap: 24px;
    }

    nav a {
      color: #475569;
      text-decoration: none;
      font-weight: 500;
    }

    nav a.on {
      color: #0D47A1;
    }

    .icon {
      border: none;
      background: transparent;
      font-size: 22px;
      cursor: pointer;
    }
  `]
})
export class AppComponent {
  mostrarNavbar = signal(true);

  links = [
    { ruta: '/', texto: 'Inicio' },
    { ruta: '/buscar', texto: 'Buscar' },
    { ruta: '/solicitud', texto: 'Mis solicitudes' },
    { ruta: '/mensajes', texto: 'Mensajes' },
    { ruta: '/pagos', texto: 'Pagos' },
    { ruta: '/asistente', texto: 'Asistente IA' }
  ];

  oscuro = signal(localStorage.getItem('tema') === 'oscuro');

  constructor(private router: Router) {
    this.aplicar();
    this.actualizarNavbar(this.router.url);

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(event => {
        this.actualizarNavbar(
          (event as NavigationEnd).urlAfterRedirects
        );
      });
  }

  alternar(): void {
    this.oscuro.update(valor => !valor);

    localStorage.setItem(
      'tema',
      this.oscuro() ? 'oscuro' : 'claro'
    );

    this.aplicar();
  }

  private aplicar(): void {
    document.documentElement.dataset['theme'] =
      this.oscuro() ? 'dark' : 'light';
  }

  private actualizarNavbar(url: string): void {
    const rutasSinNavbar = [
      '/login',
      '/admin',
      '/trabajador',
      '/cliente'
    ];

    this.mostrarNavbar.set(
      !rutasSinNavbar.some(ruta =>
        url === ruta || url.startsWith(ruta + '/')
      )
    );
  }
}