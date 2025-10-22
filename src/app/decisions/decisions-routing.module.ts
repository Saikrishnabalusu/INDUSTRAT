import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { authGuard } from '../auth.guard';
import { AppPaths } from '../appPaths';
import { ProductManagementComponent } from '../product-management/product-management.component';
import { ResearchAndDevelopmentComponent } from '../research-and-development/research-and-development.component';
import { SalesForceComponent } from '../sales-force/sales-force.component';
import { TechnicalForceComponent } from '../technical-force/technical-force.component';
import { MarketResearchComponent } from '../market-research/market-research.component';
import { LicensingComponent } from '../licensing/licensing.component';
import { CorporateCommunicationComponent } from '../corporate-communication/corporate-communication.component';
import { DecisionsComponent } from './decisions.component';
import { DebtPositionComponent } from './debt-position/debt-position.component';
import {FundTransferComponent} from "../fund-transfer/fund-transfer.component";
import {CompanyReportsComponent} from "../company-reports/company-reports.component";
import {
  ExtraMarketResearchReportsComponent
} from "../extra-market-research-reports/extra-market-research-reports.component";
import {TargetContributionComponent} from "../target-contribution/target-contribution.component";
import {MailBoxComponent} from "../mail-box/mail-box.component";
import {DecisionSupportComponent} from "../decision-support/decision-support.component";
import {TemplateContractsComponent} from "../template-contracts/template-contracts.component";
import {MarketResearchReportsComponent} from "../market-research-reports/market-research-reports.component";

const routes: Routes = [
  {
    path: '',
    component: DecisionsComponent,
    canActivate: [authGuard],
    children: [
      {
        path: AppPaths.PRODUCT_MANAGEMENT,
        component: ProductManagementComponent,
        canActivate: [authGuard],
      },
      {
        path: AppPaths.RESEARCH_AND_DEVELOPMENT,
        component: ResearchAndDevelopmentComponent,
        canActivate: [authGuard],
      },
      {
        path: AppPaths.SALES_FORCE,
        component: SalesForceComponent,
        canActivate: [authGuard],
      },
      {
        path: AppPaths.TECHNICAL_FORCE,
        component: TechnicalForceComponent,
        canActivate: [authGuard],
      },
      {
        path: AppPaths.MARKET_RESEARCH,
        component: MarketResearchComponent,
        canActivate: [authGuard],
      },
      {
        path: AppPaths.LICENSING,
        component: LicensingComponent,
        canActivate: [authGuard],
      },
      {
        path: AppPaths.CORPORATE_COMMUNICATION,
        component: CorporateCommunicationComponent,
        canActivate: [authGuard],
      },
      {
        path: AppPaths.DEBT_POSITION,
        component: DebtPositionComponent,
        canActivate: [authGuard],
      },
      {
        path: AppPaths.FUND_TRANSFER,
        component: FundTransferComponent,
        canActivate: [authGuard],
      },
      {
        path: AppPaths.COMPANY_REPORTS,
        component: CompanyReportsComponent,
        canActivate: [authGuard],
      },
      {
        path: AppPaths.MARKET_RESEARCH_REPORTS,
        component: MarketResearchReportsComponent,
        canActivate: [authGuard],
      },
      {
        path: AppPaths.EXTRA_MARKET_RESEARCH_REPORTS,
        component: ExtraMarketResearchReportsComponent,
        canActivate: [authGuard],
      },
      {
        path: AppPaths.TARGET_CONTRIBUTION,
        component: TargetContributionComponent,
        canActivate: [authGuard],
      },
      {
        path: AppPaths.MAIL_BOX,
        component: MailBoxComponent,
        canActivate: [authGuard],
      },
      {
        path: AppPaths.DECISION_SUPPORT,
        component: DecisionSupportComponent,
        canActivate: [authGuard],
      },
      {
        path: AppPaths.TEMPLATE_CONTRACTS,
        component: TemplateContractsComponent,
        canActivate: [authGuard],
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DecisionsRoutingModule {}
