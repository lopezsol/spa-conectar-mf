import { Routes } from '@angular/router';
import { ComponenteComponent } from './components/componente/componente.component';
import { EmptyRouteComponent } from './empty-route/empty-route.component';

export const routes: Routes = [
  { path: '', component: ComponenteComponent, pathMatch: 'full' },
  // {
  //   path: 'componente',
  //   component: ComponenteComponent,
  // },
  {
    path: '**',
    component: EmptyRouteComponent,
  },
];
