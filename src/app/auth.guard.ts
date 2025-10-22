import {ActivatedRouteSnapshot, CanActivateFn, Router, RouterStateSnapshot} from '@angular/router';
import {inject, Injectable} from "@angular/core";
import {AppRoutes} from "./appRoutes";

@Injectable()
export class AuthService {
  canActivate(): boolean {
    return true;
  }
  canNavigate(): boolean {
    if(sessionStorage.getItem('canNavigate')) {
      sessionStorage.clear()
      return true
    }
    // TODO: change it to return false on default
    return  true
  }
}

export const authGuard: CanActivateFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  return inject(AuthService).canActivate();
};

export const navigationGuard: CanActivateFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  const authService = inject(AuthService);
  if (authService.canNavigate()) {
    return true;
  } else {
    const router = inject(Router);
    router.navigate([AppRoutes.HOME]).then(r => {
    });
    return false;
  }
};

