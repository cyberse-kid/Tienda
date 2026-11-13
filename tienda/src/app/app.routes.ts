import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
    title: 'Arcadia TCG — Pokémon y Yu-Gi-Oh! en Chile',
  },
  {
    path: 'checkout',
    loadComponent: () => import('./pages/checkout/checkout').then((m) => m.Checkout),
    title: 'Checkout — Arcadia TCG',
  },
  { path: '**', redirectTo: '' },
];
