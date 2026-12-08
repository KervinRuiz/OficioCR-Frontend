import { Routes } from '@angular/router';
import { CategoriasComponent } from './categorias/categorias.component';
import { LoginComponent } from './login/login.component';
import { RegistroComponent } from './register/register.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'admin',
    loadComponent: () =>
      import('./dashboards/admin/admin-dashboard/admin-dashboard.component')
        .then(m => m.AdminDashboardComponent)
  },
  {
    path: 'trabajador',
    loadComponent: () =>
      import('./dashboards/trabajador/trabajador-dashboard/trabajador-dashboard.component')
        .then(m => m.TrabajadorDashboardComponent)
  },
  {
    path: 'cliente',
    loadComponent: () =>
      import('./dashboards/cliente/cliente-dashboard/cliente-dashboard.component')
        .then(m => m.ClienteDashboardComponent)
  },
  {
    path: 'categorias',
    component: CategoriasComponent
  },
  {
    path: 'buscar',
    title: 'Buscar servicios · OficioCR',
    loadComponent: () =>
      import('./pages/buscar.component').then(m => m.BuscarComponent)
  },
  {
    path: 'trabajador/:id',
    title: 'Perfil · OficioCR',
    loadComponent: () =>
      import('./pages/trabajador.component').then(m => m.TrabajadorComponent)
  },
  {
    path: 'mensajes',
    title: 'Mensajes · OficioCR',
    loadComponent: () =>
      import('./pages/mensajes.component').then(m => m.MensajesComponent)
  },
  {
    path: 'solicitud',
    title: 'Mi solicitud · OficioCR',
    loadComponent: () =>
      import('./pages/solicitud.component').then(m => m.SolicitudComponent)
  },
  {
    path: 'pagos',
    title: 'Pagos · OficioCR',
    loadComponent: () =>
      import('./pages/pagos.component').then(m => m.PagosComponent)
  },
  {
    path: 'asistente',
    title: 'Asistente IA · OficioCR',
    loadComponent: () =>
      import('./pages/asistente.component').then(m => m.AsistenteComponent)
  },
  {
    path: 'registro',
    component: RegistroComponent
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];