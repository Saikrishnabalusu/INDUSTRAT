import {
  AfterViewInit,
  Component,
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
} from 'ag-grid-community';
import { PmCellRendererComponent } from '../../product-management/pm-cell-renderer/pm-cell-renderer.component';

import { PmCellEditorComponent } from '../../product-management/pm-cell-editor/pm-cell-editor.component';
import { PREV_PROJECTS_FIRM_2 } from '../../shared/interfaces/project-details';
import { DebtDetailsService } from '../../shared/services/debt-details.service';
import { FundTransferService } from 'src/app/shared/fund-transfer.service';
import { FirmDetailsService } from 'src/app/shared/services/firm-details-service';

@Component({
  selector: 'app-debt-position',
  templateUrl: './debt-position.component.html',
  styleUrls: ['./debt-position.component.css'],
})
export class DebtPositionComponent {
  private params: any;
  public cellValue = '';
  gridAPI!: GridApi;
  private _debtAmount: number = 0;
  rowData: any[];
  private periodNumber: number = 9; //hardcoded period number replace with actual period number

  constructor(public debtDetailsService: DebtDetailsService) {
    this.rowData = this.debtDetailsService.getDebtDetailsData(
      this.periodNumber
    );
  }

  private columnDefs: ColDef[] = [
    {
      field: 'blank1',
      headerName: '',
      width: 300,
    },

    {
      field: 'period1',
      headerName: 'Period 1',
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#EFF3E8',
        color: '#4D591A',
      },
    },
    {
      field: 'period2',
      headerName: 'Period 2',
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#E2E8F9',
        color: '#0F3077',
      },
    },
    {
      field: 'period3',
      headerName: 'Period 3',
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#EFF8EB',
        color: '#30581B',
      },
    },
    {
      field: 'period4',
      headerName: 'Period 4',
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#F1E5E4',
        color: '#671D0B',
      },
    },
    {
      field: 'period5',
      headerName: 'Period 5',
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#F3EDE6',
        color: '#5C4A17',
      },
    },
    {
      field: 'period6',
      headerName: 'Period 6',
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#E6EFF5',
        color: '#19404D',
      },
    },
    {
      field: 'period7',
      headerName: 'Period 7',
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#E6F0EE',
        color: '#265A47',
      },
    },
    {
      field: 'period8',
      headerName: 'Period 8',
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#FCF8EC',
        color: '#635119',
      },
    },
    {
      field: 'period9',
      headerName: 'Period 9',
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#FCF8EC',
        color: '#635119',
      },
    },
  ];
  // 2nd table column defs.......
  public columnDefs2: ColDef[] = [
    {
      field: 'blank1',
      headerName: '',
      cellRenderer: PmCellRendererComponent,
      valueGetter: (params) => {
        if (params.node?.rowIndex != null) {
          return params.node.rowIndex + 1; // Auto-increment serial number
        }
        return null;
      },
      // cellRendererParams: {
      //   bgColor: '#FCF8EC',
      //   color: '#635119',
      // },
    },
    {
      field: 'totaldue',
      headerName: 'Total Due',
      cellRenderer: PmCellRendererComponent,
      // cellRendererParams: {
      //   bgColor: '#FCF8EC',
      //   color: '#635119',
      // },
    },
    {
      field: 'period1',
      headerName: 'Period 1',
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#EFF3E8',
        color: '#4D591A',
      },
    },
    {
      field: 'period2',
      headerName: 'Period 2',
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#E2E8F9',
        color: '#0F3077',
      },
    },
    {
      field: 'period3',
      headerName: 'Period 3',
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#EFF8EB',
        color: '#30581B',
      },
    },
    {
      field: 'period4',
      headerName: 'Period 4',
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#F1E5E4',
        color: '#671D0B',
      },
    },
    {
      field: 'period5',
      headerName: 'Period 5',
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#F3EDE6',
        color: '#5C4A17',
      },
    },
    {
      field: 'period6',
      headerName: 'Period 6',
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#E6EFF5',
        color: '#19404D',
      },
    },
    {
      field: 'period7',
      headerName: 'Period 7',
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#E6F0EE',
        color: '#265A47',
      },
    },
    {
      field: 'period8',
      headerName: 'Period 8',
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#FCF8EC',
        color: '#635119',
      },
    },
    {
      field: 'period9',
      headerName: 'Period 9',
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#FCF8EC',
        color: '#635119',
      },
    },
  ];

  // table2 row data here........
  rowData2 = [
    { blank1: '1' },
    { blank1: '2' },
    { blank1: '3' },
    { blank1: '4' },
    { blank1: '5' },
    { blank1: '6' },
    { blank1: '7' },
    { blank1: '8' },
    { blank1: '9' },
    { blank1: '10' },
    { blank1: '11' },
    { blank1: '12' },
    { blank1: '13' },
    { blank1: '14' },
    { blank1: '15' },
  ];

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
    rowStyle: { 'border-bottom': '1px solid #ccc' },
    rowHeight: 50,
    headerHeight: 60,
    suppressHorizontalScroll: true,
    getRowStyle: this.getRowStyle,
  };

  // 2nd Grid options.........................
  public gridOptions2: GridOptions = {
    columnDefs: this.columnDefs2,

    defaultColDef: {
      editable: false,
      suppressMovable: true,
      headerClass: 'my-header-class',
      cellClass: 'cell-font',
      onCellClicked: (event) => {
        this.setCellValue(event.data.projectName);
      },
    },
    rowStyle: { 'border-bottom': '1px solid #ccc' },
    rowHeight: 50,
    headerHeight: 60,
    suppressHorizontalScroll: true,
    getRowStyle: this.getRowStyle,
  };

  get debtAmount(): number {
    return this._debtAmount;
  }

  set debtAmount(amount: number) {
    this._debtAmount = amount;
  }

  onDebtAmountChange(amount: any) {
    this.debtDetailsService.debtDetails.loanForThisPeriod = amount as number;
  }

  onGridReady(params: GridReadyEvent) {
    this.gridAPI = params.api;
    this.gridAPI.setDomLayout('autoHeight');
    rowData: this.gridOptions.rowData;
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
  getLoanAmount() {
    return this.debtDetailsService.debtDetails.loanForThisPeriod;
  }
  getlengthofRepaymantPeriod() {
    return this.debtDetailsService.debtDetails.lengthOfRepaymentPeriod;
  }
  getinterestratePeriod() {
    return this.debtDetailsService.debtDetails.rateOfInterest;
  }
}
