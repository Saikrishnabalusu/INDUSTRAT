import {AfterViewInit, Component, ViewChild, ViewContainerRef} from '@angular/core';
import {ICellEditorAngularComp} from "ag-grid-angular";
import {ColDef, GridApi, GridOptions, GridReadyEvent, RowStyle} from "ag-grid-community";
import {PmCellRendererComponent} from "../pm-cell-renderer/pm-cell-renderer.component";
import {PmCellEditorComponent} from "../pm-cell-editor/pm-cell-editor.component";
import {PREV_PROJECTS_FIRM_1, PREV_PROJECTS_FIRM_2} from "../../shared/interfaces/project-details";
import {UiService} from "../../shared/services/ui/ui.service";

@Component({
  selector: 'app-spec-code-editor',
  templateUrl: './spec-code-editor.component.html',
  styleUrls: ['./spec-code-editor.component.css']
})
export class SpecCodeEditorComponent implements ICellEditorAngularComp, AfterViewInit {
  public params: any;
  public cellValue = '';
  gridAPI!: GridApi

  constructor(private uiService: UiService) {
  }
  private columnDefs: ColDef[] =  [
    { field: 'projectName',
      headerName: 'Project Name',
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#EFF3E8',
        color: '#4D591A'
      }
    },
    { field: 'technologyCode',
      headerName: 'Technology Code',
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#E2E8F9',
        color: '#0F3077'
      }
    },
    { field: '1',
      headerName: '1',
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#EFF8EB',
        color: '#30581B'
      }
    },
    { field: '2',
      headerName: '2',
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#F1E5E4',
        color: '#671D0B'
      }
    },
    { field: '3',
      headerName: '3',
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#F3EDE6',
        color: '#5C4A17'
      }
    },
    { field: '4',
      headerName: '4',
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#E6EFF5',
        color: '#19404D'
      }
    },
    { field: 'baseCost',
      headerName: 'Base Cost',
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#E6F0EE',
        color: '#265A47'
      }
    },
    { field: 'status',
      headerName: 'Status',
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#FCF8EC',
        color: '#635119'
      }
    }
  ]

  public gridOptions: GridOptions = {
    columnDefs: this.columnDefs,
    defaultColDef: {
      editable: false,
      suppressMovable: true,
      headerClass: "my-header-class",
      cellClass: 'cell-font',
      onCellClicked: (event) => {
        this.closePopup(event.data.projectName)
      }
    },
    rowStyle: { 'border-bottom': '1px solid #ccc' },
    rowHeight: 50,
    headerHeight: 60,
    suppressHorizontalScroll: true,
    getRowStyle: this.getRowStyle,

  };

  onGridReady(params: GridReadyEvent) {
    this.gridAPI = params.api;
    this.gridAPI.setDomLayout('autoHeight')
    this.gridAPI.setRowData(this.uiService.firmDetails.firm_number == 1 ? PREV_PROJECTS_FIRM_1: PREV_PROJECTS_FIRM_2)
    params.api.sizeColumnsToFit();
    window.addEventListener('resize', function () {
      setTimeout(function () {
        params.api.sizeColumnsToFit();
      });
    });
    params.api.sizeColumnsToFit();
  }

  getRowStyle(): RowStyle  {
    return { 'border-bottom': 'none' };
  }

  agInit(params: any): void {
    this.params = params;
  }

  ngAfterViewInit() {

  }

  getValue(): any {
    return this.cellValue;
  }

  setCellValue(value: string) {
    this.cellValue = value
  }

  public closePopup(value: string) {
    this.setCellValue(value)
    this.params.stopEditing();
  }

  isCancelAfterEnd() {
    return false;
  }

}
