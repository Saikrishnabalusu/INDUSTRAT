import {
  Component,
  ComponentFactoryResolver,
  ViewChild,
  ViewContainerRef,
  ViewEncapsulation
} from '@angular/core';
import {EMPTY_PRODUCT, ProductDetails} from "../shared/interfaces/product-details";
import {
  CellContextMenuEvent, CellEditorSelectorResult,
  ColDef,
  GridApi,
  GridOptions,
  GridReadyEvent, ICellEditorParams,
  IRowNode,
  RowStyle
} from "ag-grid-community";
import {DecisionsDataService} from "../shared/services/decisions-data.service";
import {PmCellRendererComponent} from "./pm-cell-renderer/pm-cell-renderer.component";
import {PmCellEditorComponent} from "./pm-cell-editor/pm-cell-editor.component";
import {Components} from "../shared/enums/components";
import {GridValidationService} from "../shared/services/validation/grid-validation.service";
import {NavigationItem} from "../shared/interfaces/navigation-item";
import {ContextMenuComponent} from "../context-menu/context-menu.component";
import {SpecCodeEditorComponent} from "./spec-code-editor/spec-code-editor.component";
import {GridValidationError} from "../shared/interfaces/grid-validation-error";
import {Grids} from "../shared/enums/grids";

class IRow {
}

@Component({
  selector: 'app-product-management',
  templateUrl: './product-management.component.html',
  styleUrls: ['./product-management.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class ProductManagementComponent {

  @ViewChild('contextMenuContainer', { read: ViewContainerRef, static: true }) container!: ViewContainerRef;
  // @ViewChild('editorPopupParent', { read: ViewContainerRef, static: true }) popUpContainer!: ViewContainerRef;

  public COMPONENT_NAME = Components.PRODUCT_MANAGEMENT
  private copiedProductData: any = null
  gridApi!: GridApi;
  private columnDefs: ColDef[] =  [
    { headerName: '#',
      valueGetter: (params) => {
        if (params.node?.rowIndex != null) {
          return params.node.rowIndex + 1; // Auto-increment serial number
        }
        return null;
      },
      width: 40,
      cellRendererParams: {
        bgColor: '#EFF3E8',
        color: '#4D591A'
      },
      editable: false,
      onCellContextMenu: (event: CellContextMenuEvent) => {
        this.contextMenu(event)
      }
    },
    { field: 'name',
      headerName: 'Name',
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#EFF3E8',
        color: '#4D591A'
      },
      cellEditor: PmCellEditorComponent,
      cellEditorParams: {
        bgColor: '#EFF3E8',
        type: 'text',
        color: '#4D591A'
      }
    },
    { field: 'prev_project_code',
      headerName: 'Specification Code',
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#E2E8F9',
        color: '#0F3077'
      },
      // onCellClicked:(params) => {
      //   this.clickState = 'single';
      // },
      // onCellDoubleClicked:(params) => {
      //   this.clickState = 'double';
      // },
      cellEditorSelector:(params) => {
        return this.cellEditorSelector(params)
      },
      cellEditorParams: {
        bgColor: '#E2E8F9',
        type: 'text',
        color: '#0F3077'
      }
    },
    { field: 'production_count',
      headerName: 'Units Produced',
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#EFF8EB',
        color: '#30581B',
        pipeName: 'k'
      },
      cellEditor: PmCellEditorComponent,
      cellEditorParams: {
        bgColor: '#EFF8EB',
        type: 'number',
        color: '#30581B',
        pipeName: 'k'
      }
    },
    { field: 'price',
      headerName: 'List Price',
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#F1E5E4',
        color: '#671D0B',
        pipeName: 'dollar'
      },
      cellEditor: PmCellEditorComponent,
      cellEditorParams: {
        bgColor: '#F1E5E4',
        type: 'number',
        color: '#671D0B',
        pipeName: 'dollar'
      }
    },
    { field: 'max_discount',
      headerName: 'Maximum Price Discount',
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#F3EDE6',
        color: '#5C4A17',
        pipeName: 'percentage'
      },
      cellEditor: PmCellEditorComponent,
      cellEditorParams: {
        bgColor: '#F3EDE6',
        type: 'number',
        color: '#5C4A17',
        pipeName: 'percentage'
      }
    },
    { field: 'sales_commission',
      headerName: 'Sales Commission',
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#E6EFF5',
        color: '#19404D',
        pipeName: 'percentage'
      },
      cellEditor: PmCellEditorComponent,
      cellEditorParams: {
        bgColor: '#E6EFF5',
        type: 'number',
        color: '#19404D',
        pipeName: 'percentage'
      }
    },
    { field: 'promotion_cost',
      headerName: 'Promotion Cost',
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#E6F0EE',
        color: '#265A47',
        pipeName: 'kDollar'
      },
      cellEditor: PmCellEditorComponent,
      cellEditorParams: {
        bgColor: '#E6F0EE',
        type: 'number',
        color: '#265A47',
        pipeName: 'kDollar'
      }
    },
    { field: 'advertising_cost',
      headerName: 'Advertising Cost',
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#FCF8EC',
        color: '#635119',
        pipeName: 'kDollar'
      },
      cellEditor: PmCellEditorComponent,
      cellEditorParams: {
        bgColor: '#FCF8EC',
        type: 'number',
        color: '#635119',
        pipeName: 'kDollar'
      }
    },
    { field: 'technical_support',
      headerName: 'Technical Support',
      cellRenderer: PmCellRendererComponent,
      cellRendererParams: {
        bgColor: '#E2E8F9',
        color: '#0F3077',
        pipeName: 'percentage'
      },
      cellEditor: PmCellEditorComponent,
      cellEditorParams: {
        bgColor: '#E2E8F9',
        type: 'number',
        color: '#0F3077',
        pipeName: 'percentage'
      }
    },
  ];
  public gridOptions: GridOptions = {
    columnDefs: this.columnDefs,
    defaultColDef: {
      editable: true,
      suppressMovable: true,
      headerClass: "my-header-class",
      cellClass: 'cell-font',
    },
    rowStyle: { 'border-bottom': '1px solid #ccc' },
    rowHeight: 50,
    headerHeight: 60,
    suppressHorizontalScroll: true,
    singleClickEdit: true,
    getRowStyle: this.getRowStyle
  };

  // public clickState: 'single' | 'double' = 'single';

  constructor(
    private decisionDataService: DecisionsDataService,
    public gridValidationService: GridValidationService,
    private componentFactoryResolver: ComponentFactoryResolver
  ) {
    this.gridValidationService.productManagementGridValidationEvent.subscribe((btnData: NavigationItem) => {
      let products: ProductDetails[] = []
      this.gridApi.forEachNode((node: IRowNode<ProductDetails>) => {
        products.push(node.data as ProductDetails)
      })
      this.gridApi.stopEditing()
      const isValid = this.isProductManagementGridRowsDataValid(products);
      this.gridValidationService.setComponentValidation(this.COMPONENT_NAME, isValid);
      this.gridValidationService.emitNavigationEvent(btnData)
    });
  }

  onGridReady(params: GridReadyEvent) {
    this.gridApi = params.api;
    this.gridApi.setDomLayout('autoHeight')
    this.gridApi.setRowData(this.generateEmptyRows(10))
    this.setProductsToGrid();
    params.api.sizeColumnsToFit();
    window.addEventListener('resize', function () {
      setTimeout(function () {
        params.api.sizeColumnsToFit();
      });
    });
    params.api.sizeColumnsToFit();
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

  cellEditorSelector (params: ICellEditorParams<IRow>): CellEditorSelectorResult {
    return {
      component: SpecCodeEditorComponent,
      popup: true,
      popupPosition: "over"
    };
  }

  handleDataChanged(newData: any) {
    // this.copiedProductData = {...newData};
    this.decisionDataService.copiedData = newData
  }
  private setProductsToGrid() {
    this.decisionDataService.products.forEach((product, index) => {
      const modifiedProduct = {
        ...product,
        // production_count: product.production_count !== undefined ? product.production_count / 1000 : undefined,
        // promotion_cost: product.promotion_cost !== undefined ? product.promotion_cost / 1000 : undefined,
        // advertising_cost: product.advertising_cost !== undefined ? product.advertising_cost / 1000 : undefined,
      };
      this.gridApi.getRowNode(String(index))?.setData(modifiedProduct);
    })
  }

  generateEmptyRows(count: number): ProductDetails[] {
    return Array.from({ length: count }, () => ({...EMPTY_PRODUCT}));
  }

  getRowStyle(): RowStyle  {
    return { 'border-bottom': 'none' };
  }

  isProductManagementGridRowsDataValid(products: ProductDetails[]): boolean {
    for (const product of products) {
      if (!this.areObjectsEqual(product, EMPTY_PRODUCT)) {
        const hasEmptyValue = Object.values(product).some(value => value === undefined || value === "");
        if (hasEmptyValue) {
          let error: GridValidationError = {
            gridName: Grids.PRODUCT_MANAGEMENT,
            errorMessage: "All values in a row are required"
          }
          this.gridValidationService.gridValidationError = error
          this.gridValidationService.error = true
          return false; // Return false if there's an empty value in the current product
        }
        let totalTechnicalForcePercentage: number = products.reduce((sum, item) => sum + (item.technical_support || 0), 0)
        if( totalTechnicalForcePercentage != 100) {
          let error: GridValidationError = {
            gridName: Grids.PRODUCT_MANAGEMENT,
            errorMessage: `Total technical support should be 100%. Current value is ${totalTechnicalForcePercentage}%`
          }
          this.gridValidationService.gridValidationError = error
          this.gridValidationService.error = true
          return false
        }
      }
    }
    this.saveProducts(products)
    return true;
  }

  private saveProducts(products: ProductDetails[]) {
    this.decisionDataService.products = products
    //   .map(product => ({
    //   ...product,
    //   production_count: product.production_count !== undefined ? product.production_count * 1000 : undefined,
    //   promotion_cost: product.promotion_cost !== undefined ? product.promotion_cost * 1000 : undefined,
    //   advertising_cost: product.advertising_cost !== undefined ? product.advertising_cost * 1000 : undefined
    // }))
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
