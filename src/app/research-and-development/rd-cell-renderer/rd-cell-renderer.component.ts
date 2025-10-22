import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import {CurrencyPipe} from "@angular/common";
import {KDollarPipe} from "../../pipes/k-dollar.pipe";

@Component({
  selector: 'app-rd-cell-renderer',
  templateUrl: './rd-cell-renderer.component.html',
  styleUrls: ['./rd-cell-renderer.component.css'],
})
export class RdCellRendererComponent {
  params!: any;
  value: any;
  agInit(params: any) {
    this.params = params;
    switch (params.pipeName) {
      case 'kDollar':
        let temp = new CurrencyPipe('en-US').transform(params.value as number, 'USD', 'symbol', '1.0-0');
        this.value = new KDollarPipe().transform(temp as string);
        break
      default:
        this.value = params.value;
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
