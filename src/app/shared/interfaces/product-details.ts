export interface ProductDetails {
  name : string | undefined
  prev_project_code : string | undefined
  production_count : number | undefined
  price : number | undefined
  max_discount : number | undefined
  sales_commission : number | undefined
  promotion_cost : number | undefined
  advertising_cost : number | undefined
  technical_support : number | undefined
}

export const EMPTY_PRODUCT = {
  name: "",
  prev_project_code: "",
  production_count: undefined,
  price: undefined,
  max_discount: undefined,
  sales_commission: undefined,
  promotion_cost: undefined,
  advertising_cost: undefined,
  technical_support: undefined,
}

export const PRODUCTS: ProductDetails[] = [
  {
    name: 'KENT',
    prev_project_code: 'PKENT',
    production_count: 25,
    price : 700,
    max_discount : 4,
    sales_commission : 2,
    promotion_cost : 80,
    advertising_cost : 20,
    technical_support : 10
  },
  {
    name: 'KEPI',
    prev_project_code: 'PKEPI',
    production_count: 45,
    price : 500,
    max_discount : 4,
    sales_commission : 2,
    promotion_cost : 80,
    advertising_cost : 20,
    technical_support : 10
  },
  {
    name: 'KEEP',
    prev_project_code: 'PKEEP',
    production_count: 35,
    price : 550,
    max_discount : 4,
    sales_commission : 5,
    promotion_cost : 250,
    advertising_cost : 40,
    technical_support : 60
  },
  {
    name: 'KELY',
    prev_project_code: 'PKELY',
    production_count: 30,
    price : 580,
    max_discount : 4,
    sales_commission : 4,
    promotion_cost : 80,
    advertising_cost : 20,
    technical_support : 20
  },
]

