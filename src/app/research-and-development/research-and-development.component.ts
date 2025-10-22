import {NavigationItem} from '../shared/interfaces/navigation-item';
import {GridValidationService} from '../shared/services/validation/grid-validation.service';
import {Component,} from '@angular/core';
import {ColDef, ColGroupDef, GridApi, GridOptions, GridReadyEvent, IRowNode, RowStyle,} from 'ag-grid-community';
import {RdCellRendererComponent} from '../research-and-development/rd-cell-renderer/rd-cell-renderer.component';
import {
  DevelopmentDetails,
  EMPTY_DEVELOPMENT_DETAILS,
  EMPTY_R_AND_D_DETAILS,
  RAndDDetails
} from '../shared/interfaces/r-and-d-details';
import {DecisionsDataService} from "../shared/services/decisions-data.service";
import {RAndDCellEditorComponent} from "./r-and-d-cell-editor/r-and-d-cell-editor.component";
import {RAndDGridValidationService} from "../shared/services/validation/r-and-d-grid-validation.service";
import {RAndDColumnHeaderData} from "../shared/constants/r-and-d-grid-validation-data";
import {Components} from "../shared/enums/components";
import {GridValidationError} from "../shared/interfaces/grid-validation-error";
import {Grids} from "../shared/enums/grids";

@Component({
  selector: 'app-research-and-development',
  templateUrl: './research-and-development.component.html',
  styleUrls: ['./research-and-development.component.css'],
})
export class ResearchAndDevelopmentComponent{

  public COMPONENT_NAME = Components.RESEARCH_AND_DEVELOPMENT
  public rAndDDetails: RAndDDetails = EMPTY_R_AND_D_DETAILS

  constructor(public gridValidationService: GridValidationService,
              public decisionsService: DecisionsDataService,
              public rAndDGridValidationService: RAndDGridValidationService
  ) {
    this.subscribeToRAndDValidationEvent();
    this.subscribeToRandHeaderDataEvent();
  }

  private subscribeToRandHeaderDataEvent() {
    this.gridValidationService.rAndDColumnsHeadersEvent.subscribe(
      (headersData: RAndDColumnHeaderData) => {
        this.rAndDGridValidationService.gridColumnsHeaderData = headersData
      }
    );
  }
  private isResearchGridDataValid(researchCode: any, investment: any): boolean {
    let isValid =  (researchCode === null && investment === null) || (researchCode !== null && investment !== null);
    if(!isValid){
      if (researchCode === null) {
        let error: GridValidationError = {
          gridName: Grids.RESEARCH_AND_DEVELOPMENT,
          errorMessage: "Technical code is required"
        }
        this.gridValidationService.gridValidationError = error
        this.gridValidationService.error = true
        return false;
      }else if(investment === null){
        let error: GridValidationError = {
          gridName: Grids.RESEARCH_AND_DEVELOPMENT,
          errorMessage: "Research investment is required"
        }
        this.gridValidationService.gridValidationError = error
        this.gridValidationService.error = true
        return false;
      }
    }
    return isValid;
  };

  private subscribeToRAndDValidationEvent() {
    this.gridValidationService.rAndDGridValidationEvent.subscribe(
      (btnData: NavigationItem) => {
        this.rAndDDetails.development_details = []
        this.gridAPI.forEachNode((node: IRowNode<DevelopmentDetails>) => {
          this.rAndDDetails.development_details.push(node.data as DevelopmentDetails)
        })
        this.gridAPI.stopEditing();
        const isDevelopmentGridRowsDataValid = this.isDevelopmentGridRowsDataValid(this.rAndDDetails);
        const isResearchGridDataValid = this.isResearchGridDataValid(this.rAndDDetails.research_code, this.rAndDDetails.investment)

        if(isDevelopmentGridRowsDataValid && isResearchGridDataValid) {
          this.saveRAndDDetails(this.rAndDDetails)
        }
        this.gridValidationService.setComponentValidation(this.COMPONENT_NAME, isDevelopmentGridRowsDataValid);
        this.gridValidationService.emitNavigationEvent(btnData)
      }
    );
  }

  techCodes: any[] = [
    { label: '1', value: '1'},
    { label: '2', value: '2'},
    { label: '3', value: '3'},
    { label: '4', value: '4'},
    { label: '5', value: '5'}
  ];

  private params: any;
  public cellValue = '';
  gridAPI!: GridApi;

  private columnDefs: (ColDef | ColGroupDef)[] = [
    {
      field: '#',
      headerName: '#',
      maxWidth: 100,
      valueGetter: (params) => {
        if (params.node?.rowIndex != null) {
          return params.node.rowIndex + 1; // Auto-increment serial number
        }
        return null;
      },
      editable: false
    },
    {
      field: 'specification_code',
      headerName: 'Spec Code',
      wrapHeaderText: true,
      resizable: true,
      cellRenderer: RdCellRendererComponent,
      cellRendererParams: {
        bgColor: '#E2E8F9',
        color: '#0F3077',
      },
      cellEditor: RAndDCellEditorComponent,
      cellEditorParams: {
        bgColor: '#E2E8F9',
        color: '#0F3077',
      }
    },
    {
      field: 'technology_code',
      headerName: 'Techno Code',
      wrapHeaderText: true,
      resizable: true,
      cellRenderer: RdCellRendererComponent,
      cellRendererParams: {
        bgColor: '#EFF8EB',
        color: '#30581B',
      },
      cellEditor: RAndDCellEditorComponent,
      cellEditorParams: {
        bgColor: '#EFF8EB',
        color: '#30581B',
        type: 'number',
      }
    },
    {
      field: 'budget',
      headerName: 'Budget',
      wrapHeaderText: true,
      resizable: true,
      cellRenderer: RdCellRendererComponent,
      cellRendererParams: {
        bgColor: '#F1E5E4',
        color: '#671D0B',
        pipeName: 'kDollar'
      },
      cellEditor: RAndDCellEditorComponent,
      cellEditorParams: {
        bgColor: '#F1E5E4',
        color: '#671D0B',
        type: 'number',
      }
    },
    {
      headerName: 'Physical Characteristics',
      children: [
        {
          field: '1',
          headerName: this.rAndDGridValidationService.gridColumnsHeaderData.firstPhysicalCharacterName,
          cellRenderer: RdCellRendererComponent,
          cellRendererParams: {
            bgColor: '#F3EDE6',
            color: '#5C4A17',
          },
          cellEditor: RAndDCellEditorComponent,
          cellEditorParams: {
            bgColor: '#F3EDE6',
            color: '#5C4A17',
            type: 'number',
          },
          singleClickEdit: true
        },
        {
          field: '2',
          headerName: this.rAndDGridValidationService.gridColumnsHeaderData.secondPhysicalCharacterName,
          cellRenderer: RdCellRendererComponent,
          cellRendererParams: {
            bgColor: '#E6EFF5',
            color: '#19404D',
          },
          cellEditor: RAndDCellEditorComponent,
          cellEditorParams: {
            bgColor: '#E6EFF5',
            color: '#19404D',
            type: 'number',
          },
          singleClickEdit: true
        },
        {
          field: '3',
          headerName: this.rAndDGridValidationService.gridColumnsHeaderData.thirdPhysicalCharacterName,
          cellRenderer: RdCellRendererComponent,
          cellRendererParams: {
            bgColor: '#EFF3E8',
            color: '#4D591A'
          },
          cellEditor: RAndDCellEditorComponent,
          cellEditorParams: {
            bgColor: '#EFF3E8',
            type: 'number',
            color: '#4D591A'
          },
          singleClickEdit: true
        },
        {
          field: '4',
          headerName: this.rAndDGridValidationService.gridColumnsHeaderData.fourthPhysicalCharacterName,
          cellRenderer: RdCellRendererComponent,
          cellRendererParams: {
            bgColor: '#FCF8EC',
            color: '#635119',
          },
          cellEditor: RAndDCellEditorComponent,
          cellEditorParams: {
            bgColor: '#FCF8EC',
            color: '#635119',
            type: 'number',
          },
          singleClickEdit: true
        },
      ],
    },

    {
      field: 'base_cost',
      headerName: 'Base Cost',
      wrapHeaderText: true,
      resizable: true,
      cellRenderer: RdCellRendererComponent,
      cellRendererParams: {
        bgColor: '#E6F0EE',
        color: '#265A47',
      },
      cellEditor: RAndDCellEditorComponent,
      cellEditorParams: {
        bgColor: '#E6F0EE',
        color: '#265A47',
        type: 'number',
      },
    },
  ];

  public gridOptions: GridOptions = {
    columnDefs: this.columnDefs,
    defaultColDef: {
      editable: true,
      suppressMovable: true,
      headerClass: 'my-header-class',
      singleClickEdit: true,
      cellClass: 'cell-font',
    },
    rowStyle: { 'border-bottom': '1px solid #ccc' },
    rowHeight: 50,
    headerHeight: 30,
    suppressHorizontalScroll: true,
    getRowStyle: this.getRowStyle,
  };

  onGridReady(params: GridReadyEvent) {
    this.gridAPI = params.api;
    this.gridAPI.setDomLayout('autoHeight');
    this.gridAPI.setRowData(this.generateEmptyRows(4));
    this.setRAndDDetailsToGrid()
    params.api.sizeColumnsToFit();
    window.addEventListener('resize', function () {
      setTimeout(function () {
        params.api.sizeColumnsToFit();
      });
    });
    params.api.sizeColumnsToFit();
  }

  generateEmptyRows(count: number): DevelopmentDetails[] {
    return Array.from({ length: count }, () => ({...EMPTY_DEVELOPMENT_DETAILS}));
  }

  private setRAndDDetailsToGrid() {
    this.rAndDDetails.research_code = this.decisionsService.researchAndDevelopmentDetails.research_code
    this.rAndDDetails.investment = this.decisionsService.researchAndDevelopmentDetails.investment
    this.decisionsService.researchAndDevelopmentDetails.development_details.forEach((devDetails, index) => {
      const modifiedDev = {
        ...devDetails,
        };
      this.gridAPI.getRowNode(String(index))?.setData(modifiedDev);
    })
  }

  getRowStyle(): RowStyle {
    return { 'border-bottom': '1px solid #efeff0' };
  }

  private isDevelopmentGridRowsDataValid(rAndDDetails: RAndDDetails): boolean {
    for (const devDetails of rAndDDetails.development_details) {
      if (!this.areObjectsEqual(devDetails, EMPTY_DEVELOPMENT_DETAILS)) {
        const hasEmptyValue = Object.values(devDetails).some(value => value === undefined || value === "");
        if (hasEmptyValue) {
          let error: GridValidationError = {
            gridName: Grids.RESEARCH_AND_DEVELOPMENT,
            errorMessage: "All values in a row are required"
          }
          this.gridValidationService.gridValidationError = error
          this.gridValidationService.error = true
          return false; // Return false if there's an empty value in the current product
        }
      }
    }
    return true;
  }

  private saveRAndDDetails(rAndDDetails: RAndDDetails) {
    this.decisionsService.researchAndDevelopmentDetails = rAndDDetails
  }

  private areObjectsEqual(obj1: any, obj2: any): boolean {
    if (obj1 === obj2) {
      return true; // If they are the same object reference, no need to compare properties
    }
    const keys1 = Object.keys(obj1);
    const keys2 = Object.keys(obj2);
    if (keys1.length !== keys2.length) {
      return false; // Different number of properties
    }
    for (const key of keys1) {
      if (obj1[key] !== obj2[key]) {
        return false; // Different property values
      }
    }
    return true; // All properties have the same values
  }
}
