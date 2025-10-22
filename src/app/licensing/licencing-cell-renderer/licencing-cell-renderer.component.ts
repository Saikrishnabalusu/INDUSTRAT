import { Component } from '@angular/core';
import {ICellRendererAngularComp} from "ag-grid-angular";
import {ICellRendererParams} from "ag-grid-community";
import {CurrencyPipe} from "@angular/common";
import {KDollarPipe} from "../../pipes/k-dollar.pipe";
import {PercentagePipe} from "../../pipes/percentage.pipe";

@Component({
  selector: 'app-licencing-cell-renderer',
  templateUrl: './licencing-cell-renderer.component.html',
  styleUrls: ['./licencing-cell-renderer.component.css']
})
export class LicencingCellRendererComponent implements ICellRendererAngularComp{

  params!: any;
  value: any

  agInit(params: any): void {
    this.params = params
    switch (params.pipeName) {
      case 'kDollar':
        let temp = new CurrencyPipe('en-US').transform(params.value as number, 'USD', 'symbol', '1.0-0');
        this.value = new KDollarPipe().transform(temp as string);
        break

      case 'percentage':
        this.value = new PercentagePipe().transform(params.value);
        break;

      default:
        this.value = params.value;
        break;
    }
  }

  refresh(params: ICellRendererParams<any>): boolean {
    return false;
  }

}
