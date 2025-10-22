import {Grids} from "../enums/grids";
import {RAndDColumnType} from "../enums/r-and-d-column-type";
import {ICellEditorParams} from "ag-grid-community";

export interface RAndDValidationData {
  gridName: Grids.RESEARCH_AND_DEVELOPMENT,
  columnName: RAndDColumnType
  value: number,
  rowIndex: number,
  params: ICellEditorParams
}
