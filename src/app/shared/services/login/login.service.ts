import { Injectable } from '@angular/core';
import { LoginData } from '../../models/login-data';
import { ApiService } from '../api/api.service';
import { INDUSTRAT_API_END_POINTS } from '../../models/industrat-endPoints';
import { LoginResponse } from '../../models/login-response';
import { FirmDetailsService } from '../firm-details-service';
import { FirmDetails } from '../../models/firm-details';
import { catchError, map, Observable, of, switchMap, throwError } from 'rxjs';
import { IndustratError } from '../../models/industrat-error';
import { API_ERRORS } from '../../errors/api-errors';
import { FirmNumber } from '../../enums/firm-number';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  isUserLoggedIn: boolean = false;
  isCredentialValid: boolean = true;

  constructor(
    private apiService: ApiService,
    private firmDetails: FirmDetailsService
  ) {}

  login(data: LoginData): Observable<boolean> {
    return this.apiService
      .post<LoginResponse | IndustratError>(
        INDUSTRAT_API_END_POINTS.LOGIN,
        data
      )
      .pipe(
        switchMap((response: LoginResponse | IndustratError) => {
          if ('tokens' in response) {
            // Successful response
            this.isCredentialValid = true;
            let returnedValue = this.handleLoginResponse(
              response as LoginResponse
            );
            return of(returnedValue);
          } else {
            // Error response
            if (response.message == API_ERRORS.INVALID_USERNAME_OR_PASSWORD) {
              this.isCredentialValid = false;
            }
            return throwError(
              () =>
                new Error(
                  response && response.message
                    ? response.message
                    : 'Login failed'
                )
            );
          }
        }),
        catchError((error: any) => {
          this.handleError(error);
          return of(false);
        })
      );
  }

  private handleLoginResponse(response: LoginResponse) {
    this.isUserLoggedIn = true;
    sessionStorage.setItem('canNavigate', 'true');
    this.firmDetails.firmDetails = new FirmDetails(
      response.userDetails.firmName,
      response.userDetails.firmNumber as FirmNumber,
      1,
      'test'
    );
    return true;
  }

  private handleError(error: Error) {
    console.log(error);
    return false;
  }
}
