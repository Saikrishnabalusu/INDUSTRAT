import {DMU, EndProduct, Geography, Size} from "./sales-force-details";

export interface TechnicalForceData {
  number_of_technical_people: number;
  technical_force_training: number;
  communications: number;
  geography: Geography;
  size: Size;
  end_product: EndProduct;
  dmu:DMU;
}

export const STATIC_TECHNICAL_FORCE_DATA: TechnicalForceData = {

  number_of_technical_people: 60,
  technical_force_training: 15,
  communications: 300,
  geography: {
    east: 30,
    central: 40,
    west: 30
  },
  size: {
    small: 40,
    medium: 10,
    large: 50
  },
  end_product: {
    instrumentation: 20,
    communication: 40,
    consumer_goods: 40
  },
  dmu: {
    product_manager: 30,
    engineer_manager: 20,
    general_manager: 20,
    purchasing_manager: 30
  }
}
