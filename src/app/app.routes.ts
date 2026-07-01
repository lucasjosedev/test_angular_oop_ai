import { Routes } from '@angular/router';
import { LoginPageComponent } from './login/login-page.component';
import { DashboardPageComponent } from './dashboard/dashboard-page.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginPageComponent },
  { path: 'dashboard', component: DashboardPageComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: '/login' }
];
