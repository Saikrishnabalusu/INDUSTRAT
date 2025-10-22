import { Component } from '@angular/core';
import {
  ColDef,
  GridOptions,
  GridApi,
  GridReadyEvent,
  RowStyle,
  AutoWidthCalculator,
  ValueGetterParams,
} from 'ag-grid-community';
import { UiService } from '../shared/services/ui/ui.service';
import { FundTransferService } from '../shared/fund-transfer.service';
import { FirmDetailsService } from '../shared/services/firm-details-service';
import { RdCellRendererComponent } from '../research-and-development/rd-cell-renderer/rd-cell-renderer.component';
import { FTCellEditorComponent } from '../ft-cell-editor/ft-cell-editor.component';

@Component({
  selector: 'app-fund-transfer',
  templateUrl: './fund-transfer.component.html',
  styleUrls: ['./fund-transfer.component.css'],
})
export class FundTransferComponent {
  rowData: any[];

  constructor(
    private fundTransferService: FundTransferService,
    public firmDetailsService: FirmDetailsService
  ) {
    this.rowData = this.fundTransferService.getFundTransferData(
      this.firmDetailsService.firmNumber
    );
  }

  public colDefs: ColDef[] = [
    {
      field: 'firm_name',
      headerName: 'Firm Name',
      width: 149,
      cellRendererParams: {
        bgColor: '#EFF3E8',
        color: '#4D591A',
      },
    },
    {
      field: 'funds_from',
      headerName: 'Funds From',
      width: 149,
      editable: true,
      singleClickEdit: true,
      cellRenderer: RdCellRendererComponent,
      cellRendererParams: {
        bgColor: '#FCF8EC',
        color: '#635119',
      },
      cellEditor: FTCellEditorComponent,
      cellEditorParams: {
        type: 'number',
        bgColor: '#FCF8EC',
        color: '#635119',
      },
    },
    {
      field: 'funds_to',
      headerName: 'Funds To',
      width: 149,
      editable: true,
      singleClickEdit: true,
      cellRenderer: RdCellRendererComponent,
      cellRendererParams: {
        bgColor: '#F1E5E4',
        color: '#671D0B',
      },
      cellEditor: FTCellEditorComponent,
      cellEditorParams: {
        type: 'number',
        bgColor: '#F1E5E4',
        color: '#671D0B',
      },
    },
    {
      headerName: 'Net',
      width: 149,
      valueGetter: this.netFundTrnsfer,
      cellRenderer: RdCellRendererComponent,
      cellRendererParams: {
        bgColor: '#F3EDE6',
        color: '#5C4A17',
      },
    },
  ];

  public gridOptions: GridOptions = {
    columnDefs: this.colDefs,

    defaultColDef: {
      editable: false,
      suppressMovable: true,
      headerClass: 'my-header-class',
      cellClass: 'cell-font',
    },

    rowStyle: { 'border-bottom': '1px solid #ccc' },
    rowHeight: 50,
    headerHeight: 60,
    suppressHorizontalScroll: true,
  };

  onGridReady(params: GridReadyEvent) {
    // this.gridAPI = params.api;
    // this.gridAPI.setDomLayout('autoHeight');
    rowData: this.gridOptions.rowData;
    // params.api.sizeColumnsToFit();
    window.addEventListener('resize', function () {
      setTimeout(function () {
        params.api.sizeColumnsToFit();
      });
    });
    params.api.sizeColumnsToFit();
  }
  private netFundTrnsfer(params: ValueGetterParams) {
    return params.data.funds_from - params.data.funds_to;
  }
}
