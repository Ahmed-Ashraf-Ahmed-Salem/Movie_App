import { Routes } from '@angular/router';
import { AdminAuthComponent } from './components/admin/admin-auth/admin-auth.component';
import { AdminDashboardComponent } from './components/admin/admin-dashboard/admin-dashboard.component';
import { UserAuthComponent } from './components/user/user-auth/user-auth.component';
import { UserDashboardComponent } from './components/user/user-dashboard/user-dashboard.component';
import { MovieDetailComponent } from './components/user/movie-detail/movie-detail.component';
import { authGuard } from './guards/auth-guard';
import { adminGuard } from './guards/admin-guard';

export const routes: Routes = [
  { path: '', redirectTo: '/admin-auth', pathMatch: 'full' },
  { path: 'admin-auth', component: AdminAuthComponent },
  { path: 'admin-dashboard', component: AdminDashboardComponent, canActivate: [adminGuard] },
  { path: 'user-auth', component: UserAuthComponent },
  { path: 'user-dashboard', component: UserDashboardComponent, canActivate: [authGuard] },
  { path: 'movie/:id', component: MovieDetailComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: '/user-auth' }
];