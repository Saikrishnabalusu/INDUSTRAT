import { Injectable } from '@angular/core';
import { IsFullWidthRowParams } from 'ag-grid-community';

@Injectable({
  providedIn: 'root',
})
export class TargetContributionDataService {
  constructor() {}
  public isFullWidthRow: (params: IsFullWidthRowParams) => boolean = (
    params: IsFullWidthRowParams
  ) => {
    if (params.rowNode.data.product_name == '') return true;
    else return false;
  };
  rowData = [
    { product_name: 'Prodduction (000)' },
    { product_name: 'Qty Sold (000)' },
    { product_name: 'List Price ($)' },
    { product_name: 'Average Price ($)' },
    { product_name: 'Expected Unit Manufacturing Cost $' },
    { product_name: 'Unit Licensing' },
    { product_name: 'Unit Commission' },
    { product_name: 'Total Unit Cost' },
    { product_name: '', isFullWidth: this.isFullWidthRow },
    { product_name: 'Revenue From Sales ($)' },
    { product_name: 'Manufacturing Cost ($)' },
    { product_name: 'Licensing Cost ($)' },
    { product_name: 'Sales Comm ($000)' },
    { product_name: 'Product Promotion ($000)' },
    { product_name: 'Product Advertising ($000)' },
    { product_name: 'Techinical Support ($000)' },
    { product_name: '', isFullWidth: this.isFullWidthRow },
    { product_name: 'Gross Marketing Contribution' },
  ];
}
