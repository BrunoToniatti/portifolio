import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Toniatti Software | Desenvolvimento de sites e sistemas sob medida' },
  {
    path: 'brutus-barbearia',
    title: 'Brutus Barbearia | Corte clássico. Barba de respeito.',
    loadComponent: () =>
      import('./brutus-barbearia/brutus-barbearia.component').then((m) => m.BrutusBarbeariaComponent),
  },
  { path: '**', redirectTo: '' },
];
