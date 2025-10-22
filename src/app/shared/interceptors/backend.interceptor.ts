import {Injectable, Injector} from '@angular/core';
import {HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpResponse} from '@angular/common/http';
import {delay, finalize, Observable, of} from 'rxjs';
import {firm_one_mock_data, firm_two_mock_data} from "../mock-data";
import {LoaderService} from "../services/loader/loader.service";
import {API_ERRORS} from "../errors/api-errors";

const user1 = {
  username: "test_001_f1",
  password: "paris"
}

const user2 = {
  username: "test_001_f2",
  password: "boston"
}

@Injectable()
export class BackendInterceptor implements HttpInterceptor {


  constructor(private injector: Injector) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    const loaderService = this.injector.get(LoaderService);
    loaderService.setLoading(true, request.url)
    const { url, method, body } = request;
    if (url.endsWith('api/v1/auth/firm-login') && method === 'POST') {
      let httpResponse: HttpResponse<any> = this.getFirmLoginData(body)
      return of(httpResponse).pipe(delay(500), finalize(() => loaderService.setLoading(false, request.url)));
    }
    return next.handle(request).pipe(
      delay(0),
      finalize(() => loaderService.setLoading(false, request.url))
    );
  }

  private getFirmLoginData(body: any) {
    if (body && this.isUserValid(body, user1)) {
      return this.getFirmOneData();
    }else if (body && this.isUserValid(body, user2)) {
      return this.getFirmTwoData();
    }else {
      return this.userNotFound()
    }
  }

  private isUserValid(body: any, user: any) {
    return body.username === user.username && body.password === user.password;
  }

  private getFirmOneData(): HttpResponse<any> {
    return new HttpResponse({
      body: firm_one_mock_data,
      status: 200
    })
  }

  private getFirmTwoData(): HttpResponse<any> {
    return new HttpResponse({
      body: firm_two_mock_data,
      status: 200
    });
  }

  private userNotFound(): HttpResponse<any>  {
    return new HttpResponse({
      status: 404,
      statusText: API_ERRORS.INVALID_USERNAME_OR_PASSWORD,
      body: {
        status: 404,
        message: API_ERRORS.INVALID_USERNAME_OR_PASSWORD
      }
    });
  }

}
