import {Grids} from "../enums/grids";
import {PMColumnType} from "../enums/pm-column-type";

export interface PMGridValidationData  {
  gridName: Grids.PRODUCT_MANAGEMENT,
  columnName: PMColumnType
  value: number,
  rowIndex: number
}
