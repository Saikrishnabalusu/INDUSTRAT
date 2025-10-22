export interface SalesForceDetails {
  structureCode: number
  numberOfSalesPeople: number
  trainingCost: number
  areaFigures: number[][]
}

export const EMPTY_SALES_FORCE_DETAILS: SalesForceDetails = {
  structureCode: 0,
  numberOfSalesPeople: 0,
  trainingCost: 0,
  areaFigures: new Array<number[]>(4).fill([]).map(() => new Array<number>(4).fill(0))
}


export interface Geography {
  east: number;
  central: number;
  west: number;
}

export interface Size {
  small: number;
  medium: number;
  large: number;
}

export interface EndProduct {
  instrumentation: number;
  communication: number;
  consumer_goods: number;
}

export interface DMU {
  product_manager: number;
  engineer_manager: number;
  general_manager: number;
  purchasing_manager: number;
}

export interface SalesForceData {
  organisational_structure_code: string;
  number_of_sales_people: number;
  sales_training: number;
  geography: Geography;
  size: Size;
  end_product: EndProduct;
  dmu:DMU;
}

const geography: Geography = {
  east: 30,
  central: 40,
  west: 30
};

const size: Size = {
  small: 40,
  medium: 10,
  large: 50
}

const end_product: EndProduct = {
  instrumentation: 20,
  communication: 40,
  consumer_goods: 40
}

const dmu: DMU = {
  product_manager: 30,
  engineer_manager: 20,
  general_manager: 20,
  purchasing_manager: 30
}

export const STATIC_SALES_FORCE_DATA: SalesForceData = {
  organisational_structure_code: 'geography',
  number_of_sales_people: 60,
  sales_training: 15,
  geography: geography,
  size: size,
  end_product: end_product,
  dmu: dmu
}
