import {Grids} from "../../enums/grids";

export interface  GridValidationError {
  gridName: Grids,
  errorMessage: string
}

export interface GridValidation {
  gridValidationError: GridValidationError
}
