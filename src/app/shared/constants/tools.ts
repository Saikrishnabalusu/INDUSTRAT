import {NavigationItem} from "../interfaces/navigation-item";
import {AppRoutes} from "../../appRoutes";
import {Components} from "../enums/components";

export const TOOLS: NavigationItem[] = [
  {
    name: "Target Contribution",
    defaultIconPath: "../../../assets/card-icons/target-contribution-default.png",
    selectedIconPath: "../../../assets/card-icons/target-contribution.png",
    isActive: false,
    styleClassName: "target-contribution",
    route: AppRoutes.TARGET_CONTRIBUTION,
    componentName: Components.TARGET_CONTRIBUTION
  },
  {
    name: "Mail Box",
    defaultIconPath: "../../../assets/card-icons/mail-box-default.png",
    selectedIconPath: "../../../assets/card-icons/mail-box.png",
    isActive: false,
    styleClassName: "mail-box",
    route: AppRoutes.MAIL_BOX,
    componentName: Components.MAIL_BOX
  },
  {
    name: "Decision Support",
    defaultIconPath: "../../../assets/card-icons/decision-support-default.png",
    selectedIconPath: "../../../assets/card-icons/decision-support.png",
    isActive: false,
    styleClassName: "decision-support",
    route: AppRoutes.DECISION_SUPPORT,
    componentName: Components.DECISION_SUPPORT
  },
  {
    name: "Template Contracts",
    defaultIconPath: "../../../assets/card-icons/template-contracts-default.png",
    selectedIconPath: "../../../assets/card-icons/template-contracts.png",
    isActive: false,
    styleClassName: "template-contracts",
    route: AppRoutes.TEMPLATE_CONTRACTS,
    componentName: Components.TEMPLATE_CONTRACTS
  }
]
