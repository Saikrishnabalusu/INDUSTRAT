import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { INDUSTRAT_API_END_POINTS } from '../../models/industrat-endPoints';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private apiUrl = environment.apiUrl; // Your API base URL
  private endpoint = INDUSTRAT_API_END_POINTS.LOGIN;
  constructor(private http: HttpClient) {}

  private handleError(error: any): Observable<never> {
    console.error('HTTP error:', error);
    return throwError(error);
  }

  get<T>(endpoint: string): Observable<T> {
    const url = `${this.apiUrl}/${this.endpoint}`;
    return this.http.get<T>(url).pipe(catchError(this.handleError));
  }

  post<T>(endpoint: string, data: any): Observable<T> {
    const url = `${this.apiUrl}/${this.endpoint}`;
    return this.http.post<T>(url, data).pipe(catchError(this.handleError));
  }
}
