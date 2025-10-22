import { NavigationItem } from '../interfaces/navigation-item';
import { AppRoutes } from '../../appRoutes';
import { Components } from '../enums/components';

export const DECISIONS: NavigationItem[] = [
  {
    name: 'Product Management',
    defaultIconPath:
      '../../../assets/card-icons/product-management-default.png',
    selectedIconPath: '../../../assets/card-icons/product-management.png',
    isActive: false,
    styleClassName: 'product-management',
    route: AppRoutes.PRODUCT_MANAGEMENT,
    componentName: Components.PRODUCT_MANAGEMENT,
  },
  {
    name: 'Research and Development',
    defaultIconPath: '../../../assets/card-icons/research-and-dev-default.png',
    selectedIconPath: '../../../assets/card-icons/research-and-dev.png',
    isActive: false,
    styleClassName: 'research-and-development',
    route: AppRoutes.RESEARCH_AND_DEVELOPMENT,
    componentName: Components.RESEARCH_AND_DEVELOPMENT,
  },
  {
    name: 'Sales Force',
    defaultIconPath: '../../../assets/card-icons/sales-force-default.png',
    selectedIconPath: '../../../assets/card-icons/sales-force.png',
    isActive: false,
    styleClassName: 'sales-force',
    route: AppRoutes.SALES_FORCE,
    componentName: Components.SALES_FORCE,
  },
  {
    name: 'Corporate Communications',
    defaultIconPath:
      '../../../assets/card-icons/corporate-communications-default.png',
    selectedIconPath: '../../../assets/card-icons/corporate-communications.png',
    isActive: false,
    styleClassName: 'corporate-communications',
    route: AppRoutes.CORPORATE_COMMUNICATION,
    componentName: Components.CORPORATE_COMMUNICATION,
  },
  {
    name: 'Technical Force',
    defaultIconPath: '../../../assets/card-icons/technical-force-default.png',
    selectedIconPath: '../../../assets/card-icons/technical-force.png',
    isActive: false,
    styleClassName: 'technical-force',
    route: AppRoutes.TECHNICAL_FORCE,
    componentName: Components.TECHNICAL_FORCE,
  },
  {
    name: 'Licensing',
    defaultIconPath: '../../../assets/card-icons/licensing-default.png',
    selectedIconPath: '../../../assets/card-icons/licensing.png',
    isActive: false,
    styleClassName: 'licensing',
    route: AppRoutes.LICENSING,
    componentName: Components.LICENSING,
  },
  {
    name: 'Market Research',
    defaultIconPath: '../../../assets/card-icons/market-research-default.png',
    selectedIconPath: '../../../assets/card-icons/market-research.png',
    isActive: false,
    styleClassName: 'market-research',
    route: AppRoutes.MARKET_RESEARCH,
    componentName: Components.MARKET_RESEARCH,
  },
  {
    name: 'Fund Transfer',
    defaultIconPath: '../../../assets/card-icons/fund-transfer-default.png',
    selectedIconPath: '../../../assets/card-icons/fund-transfer.png',
    isActive: false,
    styleClassName: 'fund-transfer',
    route: AppRoutes.FUND_TRANSFER,
    componentName: Components.FUND_TRANSFER,
  },
  {
    name: 'Debt',
    defaultIconPath: '../../../assets/card-icons/debt-default.png',
    selectedIconPath: '../../../assets/card-icons/debt.png',
    isActive: false,
    styleClassName: 'debt',
    route: AppRoutes.DEBT_POSITION,
    componentName: Components.DEBT,
  },
];
