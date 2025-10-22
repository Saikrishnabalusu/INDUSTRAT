import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { HomeComponent } from './home.component';
import { authGuard } from '../auth.guard';
// import * as path from "path";
import { AppPaths } from '../appPaths';

const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    canActivate: [authGuard],
    children: [
      {
        path: AppPaths.DECISIONS,
        canActivate: [authGuard],
        loadChildren: () =>
          import('../../app/decisions-menu/decisions-menu.module').then(
            (m) => m.DecisionsMenuModule
          ),
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class HomeRoutingModule {}
