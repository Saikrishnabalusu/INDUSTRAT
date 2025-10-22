import {
  Component,
  AfterViewInit,
  ViewChild,
  ViewContainerRef,
} from '@angular/core';
import { ICellEditorAngularComp } from 'ag-grid-angular';
import {
  ColDef,
  GridApi,
  GridOptions,
  GridReadyEvent,
  RowStyle,
  IsFullWidthRowParams,
} from 'ag-grid-community';
import { PmCellRendererComponent } from '../product-management/pm-cell-renderer/pm-cell-renderer.component';
import { TargetContributionDataService } from '../shared/services/target-contribution-data.service';

@Component({
  selector: 'app-target-contribution',
  templateUrl: './target-contribution.component.html',
  styleUrls: ['./target-contribution.component.css'],
})
export class TargetContributionComponent
  implements ICellEditorAngularComp, AfterViewInit
{
  public rowData: any;
  private params: any;
  public cellValue = '';
  gridAPI!: GridApi;
  constructor(
    private targetContributionDataService: TargetContributionDataService
  ) {
    this.targetContributionDataService = targetContributionDataService;
    // this.rowData = targetContributionDataService.rowData;
  }
  public isFullWidthRow: (params: IsFullWidthRowParams) => boolean = (
    params: IsFullWidthRowParams
  ) => {
    if (params.rowNode.data.product_name == '') return true;
    else return false;
  };
  public pmRowData = [
    { name: 'pm1', listPrice: 100, specilizationCode: 30 },
    { name: 'pm2', listPrice: 100, specilizationCode: 30 },
    { name: 'pm3', listPrice: 100, specilizationCode: 30 },
  ];
  private columnDefs: ColDef[] = [
    {
      field: 'product_name',
      headerName: 'Product Name',
      width: 220,
      cellRenderer: PmCellRendererComponent,
    },

    {
      field: this.pmRowData[0]?.name,
      headerName: this.pmRowData[0]?.name,
      width: 97,
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#EFF3E8',
        color: '#4D591A',
      },
    },
    {
      field: this.pmRowData[1]?.name,
      headerName: this.pmRowData[1]?.name,
      width: 90,
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#E2E8F9',
        color: '#0F3077',
      },
    },
    {
      field: this.pmRowData[2]?.name,
      headerName: this.pmRowData[2]?.name,
      width: 90,
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#EFF8EB',
        color: '#30581B',
      },
    },
    {
      field: this.pmRowData[3]?.name,
      headerName: this.pmRowData[3]?.name,
      width: 90,
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#F1E5E4',
        color: '#671D0B',
      },
    },
    {
      field: this.pmRowData[4]?.name,
      headerName: this.pmRowData[4]?.name,
      width: 90,
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#F3EDE6',
        color: '#5C4A17',
      },
    },
    {
      field: this.pmRowData[5]?.name,
      headerName: this.pmRowData[5]?.name,
      width: 90,
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#E6EFF5',
        color: '#19404D',
      },
    },
    {
      field: this.pmRowData[6]?.name,
      headerName: this.pmRowData[6]?.name,
      width: 90,
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#E6F0EE',
        color: '#265A47',
      },
    },
    {
      field: this.pmRowData[7]?.name,
      headerName: this.pmRowData[7]?.name,
      width: 90,
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#FCF8EC',
        color: '#635119',
      },
    },
    {
      field: this.pmRowData[8]?.name,
      headerName: this.pmRowData[8]?.name,
      width: 90,
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#F1E5E4',
        color: '#577119',
      },
    },
    {
      field: this.pmRowData[9]?.name,
      headerName: this.pmRowData[9]?.name,
      width: 90,
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#EFF8EB',
        color: '#30581B',
      },
    },
  ];
  // public isFullWidthRow: (params: IsFullWidthRowParams) => boolean = (
  //   params: IsFullWidthRowParams
  // ) => {
  //   if (params.rowNode.data.product_name == '') return true;
  //   else return false;
  // };

  // // table row data here........
  // rowData = [
  //   { product_name: 'Prodduction (000)' },
  //   { product_name: 'Qty Sold (000)' },
  //   { product_name: 'List Price ($)' },
  //   { product_name: 'Average Price ($)' },
  //   { product_name: 'Expected Unit Manufacturing Cost $' },
  //   { product_name: 'Unit Licensing' },
  //   { product_name: 'Unit Commission' },
  //   { product_name: 'Total Unit Cost' },
  //   { product_name: '', isFullWidth: this.isFullWidthRow },
  //   { product_name: 'Revenue From Sales ($)' },
  //   { product_name: 'Manufacturing Cost ($)' },
  //   { product_name: 'Licensing Cost ($)' },
  //   { product_name: 'Sales Comm ($000)' },
  //   { product_name: 'Product Promotion ($000)' },
  //   { product_name: 'Product Advertising ($000)' },
  //   { product_name: 'Techinical Support ($000)' },
  //   { product_name: '', isFullWidth: this.isFullWidthRow },
  //   { product_name: 'Gross Marketing Contribution' },
  // ];

  public gridOptions: GridOptions = {
    columnDefs: this.columnDefs,

    defaultColDef: {
      editable: false,
      suppressMovable: true,
      headerClass: 'my-header-class',
      cellClass: 'cell-font',
      onCellClicked: (event) => {
        this.setCellValue(event.data.projectName);
      },
    },
    rowData: this.targetContributionDataService.rowData,
    rowStyle: { 'border-bottom': '1px solid #ccc' },
    rowHeight: 50,
    headerHeight: 60,
    suppressHorizontalScroll: true,
    getRowStyle: this.getRowStyle,
  };

  onGridReady(params: GridReadyEvent) {
    this.gridAPI = params.api;
    this.gridAPI.setDomLayout('autoHeight');
    // this.isFullWidthRow;
    // this.gridAPI.setRowData(PREV_PROJECTS);
    params.api.sizeColumnsToFit();
    window.addEventListener('resize', function () {
      setTimeout(function () {
        params.api.sizeColumnsToFit();
      });
    });
    params.api.sizeColumnsToFit();
  }

  getRowStyle(): RowStyle {
    return { 'border-bottom': 'none' };
  }

  agInit(params: any): void {
    this.params = params;
  }

  ngAfterViewInit() {}

  getValue(): any {
    return this.cellValue;
  }

  setCellValue(value: string) {
    this.cellValue = value;
    this.closePopup();
  }

  public closePopup() {
    this.params.stopEditing();
  }

  isCancelAfterEnd() {
    return false;
  }
}
