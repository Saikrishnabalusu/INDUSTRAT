import {NavigationItem} from "../interfaces/navigation-item";
import {AppRoutes} from "../../appRoutes";
import {Components} from "../enums/components";

export const REPORTS: NavigationItem[] = [
  {
    name: "Company Reports",
    defaultIconPath: "../../../assets/card-icons/company-reports-default.png",
    selectedIconPath: "../../../assets/card-icons/company-reports.png",
    isActive: false,
    styleClassName: "company-reports",
    route: AppRoutes.COMPANY_REPORTS,
    componentName: Components.COMPANY_REPORTS
  },
  {
    name: "Market Research Reports",
    defaultIconPath: "../../../assets/card-icons/market-research-reports-default.png",
    selectedIconPath: "../../../assets/card-icons/market-research-reports.png",
    isActive: false,
    styleClassName: "market-research-reports",
    route: AppRoutes.MARKET_RESEARCH_REPORTS,
    componentName: Components.MARKET_RESEARCH_REPORTS
  },
  {
    name: "Extra Market Research Reports",
    defaultIconPath: "../../../assets/card-icons/extra-market-research-reports-default.png",
    selectedIconPath: "../../../assets/card-icons/extra-market-research-reports.png",
    isActive: false,
    styleClassName: "extra-market-research-reports",
    route: AppRoutes.EXTRA_MARKET_RESEARCH_REPORTS,
    componentName: Components.EXTRA_MARKET_RESEARCH_REPORTS
  },
  {
    name: "Budget Report",
    defaultIconPath: "../../../assets/card-icons/budget-report-default.png",
    selectedIconPath: "../../../assets/card-icons/budget-report.png",
    isActive: false,
    styleClassName: "budget-report",
    route: '',
    componentName: Components.BUDGET_REPORT
  },
]
