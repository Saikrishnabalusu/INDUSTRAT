import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { navigationGuard, authGuard } from './auth.guard';

import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { AppPaths } from './appPaths';

const routes: Routes = [
  { path: '', redirectTo: AppPaths.HOME, pathMatch: 'full' },
  { path: AppPaths.LOGIN, component: LoginComponent },
  { path: AppPaths.HOME, component: HomeComponent, canActivate: [authGuard] },
  {
    path: AppPaths.DECISIONS,
    canActivate: [authGuard, navigationGuard],
    loadChildren: () =>
      import('./decisions/decisions.module').then((m) => m.DecisionsModule),
  },
  { path: '**', component: PageNotFoundComponent, canActivate: [authGuard] },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
