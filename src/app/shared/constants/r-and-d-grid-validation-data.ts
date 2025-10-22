export enum ProductType {
  DEFAULT = "default",
  KOREX = "korex",
  LOMEX = "lomex"
}

export interface RAndDColumnHeaderData {
  productTye: ProductType,
  firstPhysicalCharacterName: string,
  firstPhysicalCharacterMinimumValue: number,
  firstPhysicalCharacterMaximumValue: number,
  secondPhysicalCharacterName: string,
  secondPhysicalCharacterMinimumValue: number,
  secondPhysicalCharacterMaximumValue: number,
  thirdPhysicalCharacterName: string,
  thirdPhysicalCharacterMinimumValue: number,
  thirdPhysicalCharacterMaximumValue: number,
  fourthPhysicalCharacterName: string,
  fourthPhysicalCharacterMinimumValue: number,
  fourthPhysicalCharacterMaximumValue: number
}

export const KOREX_PRODUCT_VALUES: RAndDColumnHeaderData = {
  productTye: ProductType.KOREX,
  firstPhysicalCharacterName: "Resistance",
  firstPhysicalCharacterMinimumValue: 500,
  firstPhysicalCharacterMaximumValue: 4500,
  secondPhysicalCharacterName: "Suspension",
  secondPhysicalCharacterMinimumValue: 15,
  secondPhysicalCharacterMaximumValue: 55,
  thirdPhysicalCharacterName: "Frequency",
  thirdPhysicalCharacterMinimumValue: 30,
  thirdPhysicalCharacterMaximumValue: 200,
  fourthPhysicalCharacterName: "Density",
  fourthPhysicalCharacterMinimumValue: 500,
  fourthPhysicalCharacterMaximumValue: 800
}

export const LOMEX_PRODUCT_VALUES: RAndDColumnHeaderData = {
  productTye: ProductType.LOMEX,
  firstPhysicalCharacterName: "Resistance",
  firstPhysicalCharacterMinimumValue: 5,
  firstPhysicalCharacterMaximumValue: 30,
  secondPhysicalCharacterName: "Suspension",
  secondPhysicalCharacterMinimumValue: 50,
  secondPhysicalCharacterMaximumValue: 150,
  thirdPhysicalCharacterName: "Frequency",
  thirdPhysicalCharacterMinimumValue: 15,
  thirdPhysicalCharacterMaximumValue: 80,
  fourthPhysicalCharacterName: "Density",
  fourthPhysicalCharacterMinimumValue: 200,
  fourthPhysicalCharacterMaximumValue: 700
}

export const DEFAULT_PRODUCT_VALUES: RAndDColumnHeaderData = {
  productTye: ProductType.DEFAULT,
  firstPhysicalCharacterName: "1",
  firstPhysicalCharacterMinimumValue: 500,
  firstPhysicalCharacterMaximumValue: 1200,
  secondPhysicalCharacterName: "2",
  secondPhysicalCharacterMinimumValue: 10,
  secondPhysicalCharacterMaximumValue: 105,
  thirdPhysicalCharacterName: "3",
  thirdPhysicalCharacterMinimumValue: 3,
  thirdPhysicalCharacterMaximumValue: 200,
  fourthPhysicalCharacterName: "4",
  fourthPhysicalCharacterMinimumValue: 500,
  fourthPhysicalCharacterMaximumValue: 800
}
