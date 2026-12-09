import { Routes } from '@angular/router';
import { CategoriasComponent } from './categorias/categorias.component';
import { LoginComponent } from './login/login.component';
import { RegistroComponent } from './register/register.component';
import { ServiciosComponent } from './trabajador/servicios/servicios.component';
import { SolicitudesComponent } from './trabajador/solicitudes/solicitudes.component';
import { SolicitudesClienteComponent } from './cliente/solicitudes/SolicitudesCliente.component';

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
    path: 'servicios',
    component: ServiciosComponent
  },
  {
    path: 'solicitudes',
    component: SolicitudesComponent
  },
  {
    path: 'solicitudCliente',
    component: SolicitudesClienteComponent
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];