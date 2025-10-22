import {Component} from '@angular/core';
import {LoaderService} from "./shared/services/loader/loader.service";
import {delay} from "rxjs";
import {GridValidationService} from "./shared/services/validation/grid-validation.service";
import {GridValidationError} from "./shared/interfaces/grid-validation-error";
import {Grids} from "./shared/enums/grids";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Industrat-Decision';
  loading: boolean = false;

  constructor(
    private _loading: LoaderService,
    public validationService: GridValidationService
  ){ }

  ngOnInit() {
    this.listenToLoading();
  }

  /**
   * Listen to the loadingSub property in the LoadingService class. This drives the
   * display of the loading spinner.
   */
  listenToLoading(): void {
    this._loading.loadingSub
      .pipe(delay(0)) // This prevents a ExpressionChangedAfterItHasBeenCheckedError for subsequent requests
      .subscribe((loading) => {
        this.loading = loading;
      });
  }
}
