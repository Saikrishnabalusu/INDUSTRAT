import {AppRoutes} from "../../appRoutes";

export interface SideNavBtnData {
  name: string
  selectedIconPath: string
  defaultIconPath: string
  route: string
}

export const sideNavBtnData: SideNavBtnData[] = [
  {
    name: 'Product Management',
    selectedIconPath: '../../assets/side-nav-icons/product-mgmt/product-mgmt.png',
    defaultIconPath: '../../assets/side-nav-icons/product-mgmt/product-mgmt.png',
    route: AppRoutes.PRODUCT_MANAGEMENT
  },
  {
    name: 'Research And Development',
    selectedIconPath: '../../assets/side-nav-icons/r-and-d/r-and-d-selected.png',
    defaultIconPath: '../../assets/side-nav-icons/r-and-d/r-and-d.png',
    route: AppRoutes.RESEARCH_AND_DEVELOPMENT
  },
  {
    name: 'Sales Force',
    selectedIconPath: '../../assets/side-nav-icons/technical-force/technical-force-selected.png',
    defaultIconPath: '../../assets/side-nav-icons/technical-force/technical-force.png',
    route: AppRoutes.SALES_FORCE
  },
  {
    name: 'Technical Force',
    selectedIconPath: '../../assets/side-nav-icons/technical-force/technical-force-selected.png',
    defaultIconPath: '../../assets/side-nav-icons/technical-force/technical-force.png',
    route: AppRoutes.TECHNICAL_FORCE
  },
  {
    name: 'Licensing',
    selectedIconPath: '../../assets/side-nav-icons/licensing/licensing-selected.png',
    defaultIconPath: '../../assets/side-nav-icons/licensing/licensing.png',
    route: AppRoutes.LICENSING
  },
  {
    name: 'Corporate Communication',
    selectedIconPath: '../../assets/side-nav-icons/corporate-comm/corporate-comm-selected.png',
    defaultIconPath: '../../assets/side-nav-icons/corporate-comm/corporate-comm.png',
    route: AppRoutes.CORPORATE_COMMUNICATION
  },
  {
    name: 'Market Research',
    selectedIconPath: '../../assets/side-nav-icons/market-research/market-research-selected.png',
    defaultIconPath: '../../assets/side-nav-icons/market-research/fund-transfer.png',
    route: AppRoutes.MARKET_RESEARCH
  }
]
