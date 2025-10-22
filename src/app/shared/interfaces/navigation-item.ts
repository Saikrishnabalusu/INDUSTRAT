import {AppRoutes} from "../../appRoutes";
import {Components} from "../enums/components";

export interface NavigationItem {
  name: string,
  defaultIconPath: string,
  selectedIconPath: string,
  isActive: boolean,
  styleClassName: string
  route:string
  componentName: Components
}

export const EMPTY_NAVIGATION_ITEM: NavigationItem = {
  name: '',
  defaultIconPath: "",
  selectedIconPath: "",
  isActive: false,
  styleClassName: '',
  route: AppRoutes.DECISIONS,
  componentName: Components.EMPTY
};

