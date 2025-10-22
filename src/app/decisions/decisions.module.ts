import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {DecisionsRoutingModule} from "./decisions-routing.module";
import { BudgetSummaryComponent } from '../decisions/decision-menu/budget-summary/budget-summary.component';
import { ProgressBarComponent } from './progress-bar/progress-bar.component';
import { FormsModule } from '@angular/forms';
import {KDollarPipe} from "../pipes/k-dollar.pipe";
import {PercentagePipe} from "../pipes/percentage.pipe";

@NgModule({
  declarations: [
    BudgetSummaryComponent,
    ProgressBarComponent,
    KDollarPipe,
    PercentagePipe,
  ],
  exports: [
    BudgetSummaryComponent,
    ProgressBarComponent,
    KDollarPipe,
    PercentagePipe,
  ],
  imports: [
    CommonModule,
    DecisionsRoutingModule,
    FormsModule
  ]
})
export class DecisionsModule { }
