import { Component } from '@angular/core';
import {ICellRendererAngularComp} from "ag-grid-angular";
import {ICellRendererParams} from "ag-grid-community";
import {KDollarPipe} from "../../pipes/k-dollar.pipe";
import {PercentagePipe} from "../../pipes/percentage.pipe";
import {CurrencyPipe} from "@angular/common";

@Component({
  selector: 'app-pm-cell-renderer',
  templateUrl: './pm-cell-renderer.component.html',
  styleUrls: ['./pm-cell-renderer.component.css']
})
export class PmCellRendererComponent implements ICellRendererAngularComp {

  params!: any;
  value: any

  agInit(params: any) {
    this.params = params;
    switch (params.pipeName) {
      case 'kDollar':
        let temp = new CurrencyPipe('en-US').transform(params.value as number, 'USD', 'symbol', '1.0-0');
        this.value = new KDollarPipe().transform(temp as string);
        break
      case 'dollar':
        this.value = new CurrencyPipe('en-US').transform(params.value as number, 'USD', 'symbol', '1.0-0');
        break;
      case 'percentage':
        this.value = new PercentagePipe().transform(params.value);
        break;
      case 'k':
        this.value = new KDollarPipe().transform(params.value as string);
        break;
      default:
        this.value = params.value;
        break;
    }
  }

  refresh(params: ICellRendererParams) {
    this.params = params;
    this.agInit(params)
    // As we have updated the params we return true to let AG Grid know we have handled the refresh.
    // So AG Grid will not recreate the cell renderer from scratch.
    return true;
  }

}
