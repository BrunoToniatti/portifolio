import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Toniatti Software | Sistemas, Sites e IA sob medida' },
  { path: '**', redirectTo: '' },
];
