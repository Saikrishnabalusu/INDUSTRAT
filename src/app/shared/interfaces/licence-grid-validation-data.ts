import {Grids} from "../enums/grids";
import {PMColumnType} from "../enums/pm-column-type";
import {LicenceGridColumnType} from "../enums/LicenceGridColumnType";

export interface LicenceGridValidationData {
  gridName: Grids.LICENSING,
  columnName: LicenceGridColumnType
  value: number,
  rowIndex: number
}
