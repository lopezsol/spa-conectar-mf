import { Routes } from '@angular/router';
import { HomeComponent } from './home/home/home.component';
import { EmptyRouteComponent } from './empty-route/empty-route.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, pathMatch: 'full' },
  {
    path: 'home',
    component: HomeComponent,
  },
  {
    path: '**',
    component: EmptyRouteComponent,
  },
];
