import {
  AfterViewInit,
  Component, ComponentFactoryResolver, ViewChild, ViewContainerRef,
} from '@angular/core';
import { ICellEditorAngularComp } from 'ag-grid-angular';
import {
  CellContextMenuEvent,
  CellEditorSelectorResult,
  ColDef,
  GridApi,
  GridOptions,
  GridReadyEvent, ICellEditorParams, IRowNode,
  RowStyle,
} from 'ag-grid-community';
import { PmCellRendererComponent } from '../product-management/pm-cell-renderer/pm-cell-renderer.component';
import {EMPTY_LICENCE_DATA, LicenseDetails, Licenses} from "../shared/interfaces/licenses";
import {DecisionsDataService} from "../shared/services/decisions-data.service";
import {GridValidationService} from "../shared/services/validation/grid-validation.service";
import {LicencingCellRendererComponent} from "./licencing-cell-renderer/licencing-cell-renderer.component";
import {LicencingCellEditorComponent} from "./licencing-cell-editor/licencing-cell-editor.component";
import {SpecCodeEditorComponent} from "../product-management/spec-code-editor/spec-code-editor.component";
import {ContextMenuComponent} from "../context-menu/context-menu.component";
import {NavigationItem} from "../shared/interfaces/navigation-item";
import {EMPTY_PRODUCT, ProductDetails} from "../shared/interfaces/product-details";
import {GridValidationError} from "../shared/interfaces/grid-validation-error";
import {Grids} from "../shared/enums/grids";
import {Components} from "../shared/enums/components";

@Component({
  selector: 'app-licensing',
  templateUrl: './licensing.component.html',
  styleUrls: ['./licensing.component.css'],
})
export class LicensingComponent {

  @ViewChild('contextMenuContainer', { read: ViewContainerRef, static: true }) container!: ViewContainerRef;
  COMPONENT_NAME = Components.LICENSING
  public licencedOutGridParams: any;
  public licencedInGridParams: any;
  public licencedOutGridAPI!: GridApi<any>;
  public licencedInGridAPI!: GridApi<any>;
  public licencedOutGridColumnDefs: ColDef[] = [
    {
      headerName: '#',
      width: 70,
      valueGetter: (params) => {
        if (params.node?.rowIndex != null) {
          return params.node.rowIndex + 1; // Auto-increment serial number
        }
        return null;
      },
      editable: false,
      onCellContextMenu: (event: CellContextMenuEvent) => {
        this.contextMenu(event)
      }
    },
    {
      field: 'projectName',
      headerName: 'Project Name',
      cellRenderer: LicencingCellRendererComponent,
      cellRendererParams: {
        bgColor: '#EFF3E8',
        color: '#4D591A'
      },
      cellEditorSelector:(params) => {
        return this.projectsOutCellEditorSelector()
      },
    },
    {
      field: 'firmNumber',
      headerName: 'To Firm',
      cellRenderer: LicencingCellRendererComponent,
      cellRendererParams: {
        bgColor: '#E2E8F9',
        color: '#0F3077',
      },
      cellEditor: LicencingCellEditorComponent,
      cellEditorParams: {
        bgColor: '#E2E8F9',
        color: '#0F3077',
        type: 'number'
      },
    },
    {
      field: 'minimumFees',
      headerName: 'Minimum Annual Fee',
      cellRenderer: LicencingCellRendererComponent,
      cellRendererParams: {
        bgColor: '#EFF8EB',
        color: '#30581B',
        pipeName: 'kDollar'
      },
      cellEditor: LicencingCellEditorComponent,
      cellEditorParams: {
        bgColor: '#EFF8EB',
        color: '#30581B',
        type: 'number'
      },
    },
    {
      field: 'percentage',
      headerName: 'Royalty',
      cellRenderer: LicencingCellRendererComponent,
      cellRendererParams: {
        bgColor: '#F1E5E4',
        color: '#671D0B',
        pipeName: 'percentage'
      },
      cellEditor: LicencingCellEditorComponent,
      cellEditorParams: {
        bgColor: '#F1E5E4',
        color: '#671D0B',
        type: 'number'
      },
    },
  ];
  public licencedInGridColumnDefs: ColDef[] = [
    {
      headerName: '#',
      width: 70,
      valueGetter: (params) => {
        if (params.node?.rowIndex != null) {
          return params.node.rowIndex + 1; // Auto-increment serial number
        }
        return null;
      },
      editable: false,
      onCellContextMenu: (event: CellContextMenuEvent) => {
        this.contextMenu(event)
      }
    },
    {
      field: 'projectName',
      headerName: 'Project Name',
      cellRenderer: LicencingCellRendererComponent,
      cellRendererParams: {
        bgColor: '#EFF3E8',
        color: '#4D591A',
      },
      cellEditorSelector:(params) => {
        return this.projectsInCellEditorSelector()
      },
    },
    {
      field: 'firmNumber',
      headerName: 'From Firm',
      cellRenderer: LicencingCellRendererComponent,
      cellRendererParams: {
        bgColor: '#E2E8F9',
        color: '#0F3077',
      },
      cellEditor: LicencingCellEditorComponent,
      cellEditorParams: {
        bgColor: '#E2E8F9',
        color: '#0F3077',
        type: 'number'
      },
    },
    {
      field: 'minimumFees',
      headerName: 'Minimum Annual Fee',
      cellRenderer: LicencingCellRendererComponent,
      cellRendererParams: {
        bgColor: '#EFF8EB',
        color: '#30581B',
        pipeName: 'kDollar'
      },
      cellEditor: LicencingCellEditorComponent,
      cellEditorParams: {
        bgColor: '#EFF8EB',
        color: '#30581B',
        type: 'number'
      },
    },
    {
      field: 'percentage',
      headerName: 'Royalty',
      cellRenderer: LicencingCellRendererComponent,
      cellRendererParams: {
        bgColor: '#F1E5E4',
        color: '#671D0B',
        pipeName: 'percentage'
      },
      cellEditor: LicencingCellEditorComponent,
      cellEditorParams: {
        bgColor: '#F1E5E4',
        color: '#671D0B',
        type: 'number'
      },
    },
  ];

  public licencedOutGridOptions: GridOptions = {
    columnDefs: this.licencedOutGridColumnDefs,
    defaultColDef: {
      editable: true,
      suppressMovable: true,
      headerClass: 'my-header-class',
      cellClass: 'cell-font',
      singleClickEdit: true
    },
    rowStyle: { 'border-bottom': '1px solid #ccc' },
    rowHeight: 50,
    headerHeight: 65,
    suppressHorizontalScroll: true,
    getRowStyle: this.getRowStyle,
  };

  public licencedInGridOptions: GridOptions = {
    columnDefs: this.licencedInGridColumnDefs,
    defaultColDef: {
      editable: true,
      suppressMovable: true,
      headerClass: 'my-header-class',
      cellClass: 'cell-font',
      singleClickEdit: true
    },
    rowStyle: { 'border-bottom': '1px solid #ccc' },
    rowHeight: 50,
    headerHeight: 65,
    suppressHorizontalScroll: true,
    getRowStyle: this.getRowStyle,
  };

  constructor(
    private decisionDataService: DecisionsDataService,
    public gridValidationService: GridValidationService,
    private componentFactoryResolver: ComponentFactoryResolver
  ) {
    this.gridValidationService.licencingGridValidationEvent.subscribe((btnData: NavigationItem) => {
      this.subscribeToGridValidationEvent()
      this.gridValidationService.emitNavigationEvent(btnData)
    });
  }

  async subscribeToGridValidationEvent(){
    let outLicencesList: LicenseDetails[] = []
    let inLicencesList: LicenseDetails[] = []

    this.licencedOutGridAPI.stopEditing()
    this.licencedOutGridAPI.forEachNode((node: IRowNode<LicenseDetails>) => {
      outLicencesList.push(node.data as LicenseDetails)
    })
    // await new Promise<void>((resolve) => {
    //   this.licencedOutGridAPI.forEachNode((node: IRowNode<LicenseDetails>) => {
    //     outLicencesList.push(node.data as LicenseDetails);
    //   });
    // });

    this.licencedInGridAPI.stopEditing()
    this.licencedInGridAPI.forEachNode((node: IRowNode<LicenseDetails>) => {
      inLicencesList.push(node.data as LicenseDetails)
    })

    // await new Promise<void>((resolve) => {
    //   this.licencedInGridAPI.forEachNode((node: IRowNode<LicenseDetails>) => {
    //     inLicencesList.push(node.data as LicenseDetails);
    //   });
    // });

    const isOutLicencesDataValid = this.isLicencingGridRowDataValid(outLicencesList);
    const isInLicencesDataValid = this.isLicencingGridRowDataValid(inLicencesList);

    console.log(this.decisionDataService.decisions)
    this.gridValidationService.setComponentValidation(this.COMPONENT_NAME, isOutLicencesDataValid && isInLicencesDataValid);

    if(isOutLicencesDataValid && isInLicencesDataValid) {
      let licences: Licenses = {
        inLicenceList: inLicencesList,
        outLicenceList: outLicencesList
      }
      this.saveLicences(licences)
    }
  }

  isLicencingGridRowDataValid(licences: LicenseDetails[]): boolean {
    for (const licence of licences) {
      if (!this.areObjectsEqual(licence, EMPTY_LICENCE_DATA)) {
        const hasEmptyValue = Object.values(licence).some(value => value === undefined || value === "");
        if (hasEmptyValue) {
          let error: GridValidationError = {
            gridName: Grids.LICENSING,
            errorMessage: "All values in a row are required"
          }
          this.gridValidationService.gridValidationError = error
          this.gridValidationService.error = true
          return false;
        }
      }
    }
    return true;
  }


  onLicencedOutGridReady(params: GridReadyEvent) {
    this.licencedOutGridAPI = params.api;
    this.licencedOutGridAPI.setDomLayout('autoHeight');
    this.licencedOutGridAPI.setRowData(this.generateEmptyRows(5))
    this.setLicencesToGrid(
      this.licencedOutGridAPI,
      this.decisionDataService.licenses.outLicenceList
    )
    params.api.sizeColumnsToFit();
    window.addEventListener('resize', function () {
      setTimeout(function () {
        params.api.sizeColumnsToFit();
      });
    });
    params.api.sizeColumnsToFit();
  }

  onLicencedInGridReady(params: GridReadyEvent) {
    this.licencedInGridAPI = params.api;
    this.licencedInGridAPI.setDomLayout('autoHeight');
    this.licencedInGridAPI.setRowData(this.generateEmptyRows(5))
    this.setLicencesToGrid(
      this.licencedInGridAPI,
      this.decisionDataService.licenses.inLicenceList
    )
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

  private generateEmptyRows(count: number) {
    return Array.from({ length: count }, () => ({...EMPTY_LICENCE_DATA}));
  }

  private setLicencesToGrid(gridApi: GridApi<any>, licenceList: LicenseDetails[]) {
    licenceList.forEach((licence, index) => {
      const modifiedLicence = {
        ...licence,
        minimumFees: licence.minimumFees !== undefined ? licence.minimumFees / 1000 : undefined
      }
      gridApi.getRowNode(String(index))?.setData(modifiedLicence);
    })
  }

  projectsOutCellEditorSelector (): CellEditorSelectorResult {
    return {
      component: SpecCodeEditorComponent,
      popup: true,
      popupPosition: "over"
    };
  }

  projectsInCellEditorSelector (): CellEditorSelectorResult {
    return {
      component: SpecCodeEditorComponent,
      popup: true,
      popupPosition: "over"
    };
  }

  contextMenu(event: CellContextMenuEvent) {
    this.container.clear();
    const componentFactory = this.componentFactoryResolver.resolveComponentFactory(ContextMenuComponent);
    let component = this.container.createComponent(componentFactory);
    (<ContextMenuComponent>component.instance).menuEvent = event.event;
    (<ContextMenuComponent>component.instance).menuSelector = event.event!.target;
    (<ContextMenuComponent>component.instance).menuItems = [
      {
        title: 'Copy',
        action: 'copy'
      },
      {
        title: 'Paste',
        action: 'paste'
      },
      {
        title: 'Delete',
        action: 'delete'
      }
    ];
    (<ContextMenuComponent>component.instance).cellContextMenuEvent = event;
    (<ContextMenuComponent>component.instance).copiedData = this.decisionDataService.copiedData;
    (<ContextMenuComponent>component.instance).changeData.subscribe(this.handleDataChanged);
  };

  handleDataChanged(newData: any) {
    // this.copiedProductData = {...newData};
    this.decisionDataService.copiedData = newData
  }

  private saveLicences(licences: Licenses) {
    this.decisionDataService.licenses.inLicenceList = licences.inLicenceList.map(licence => ({
      ...licence,
      minimumFees: licence.minimumFees !== undefined ? licence.minimumFees * 1000 : undefined
    }))
    this.decisionDataService.licenses.outLicenceList = licences.outLicenceList.map(licence => ({
      ...licence,
      minimumFees: licence.minimumFees !== undefined ? licence.minimumFees * 1000 : undefined
    }))
    console.log(this.decisionDataService.licenses)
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
