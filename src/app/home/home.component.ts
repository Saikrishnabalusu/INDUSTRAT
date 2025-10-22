import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AppRoutes } from '../appRoutes';
import { UiService } from '../shared/services/ui/ui.service';
import { FirmDetails } from '../shared/models/firm-details';
import { FirmNumber } from '../shared/enums/firm-number';
import { LoginService } from '../shared/services/login/login.service';
import { FormBuilder, Validators } from '@angular/forms';
import { LoginData } from '../shared/models/login-data';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent {
  constructor(
    private router: Router,
    private uiService: UiService,
    public loginService: LoginService,
    private loginFormBuilder: FormBuilder
  ) {}
  appRoutes = AppRoutes;

  loginForm = this.loginFormBuilder.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  onSubmit() {
    this.loginForm.markAllAsTouched();
    if (this.loginForm.valid) {
      let loginData: LoginData = {
        username: this.loginForm.controls.username.value,
        password: this.loginForm.controls.password.value,
      };
      this.loginService.login(loginData).subscribe((isLoggedIn) => {
        if (isLoggedIn) {
          this.processLogin();
        }
      });
    }
  }

  processLogin() {
    const data = {
      parentPage: 'home',
    };
    this.router
      .navigate([this.appRoutes.DECISIONS], { state: data })
      .then((r) => {});
  }

  setFirmDetails(
    name: string,
    firmNumber: FirmNumber,
    periodNumber: number,
    industryName: string
  ) {
    this.uiService.firmDetails = new FirmDetails(
      name,
      firmNumber,
      periodNumber,
      industryName
    );
  }

  help() {}
}
