import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AgGridModule } from 'ag-grid-angular';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';

import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { ProductManagementComponent } from './product-management/product-management.component';
import { ResearchAndDevelopmentComponent } from './research-and-development/research-and-development.component';
import { SalesForceComponent } from './sales-force/sales-force.component';
import { TechnicalForceComponent } from './technical-force/technical-force.component';
import { LicensingComponent } from './licensing/licensing.component';
import { CorporateCommunicationComponent } from './corporate-communication/corporate-communication.component';
import { MarketResearchComponent } from './market-research/market-research.component';
import { LoginComponent } from './login/login.component';

import { AppRoutingModule } from './app-routing.module';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { BudgetPopupComponent } from './budget-popup/budget-popup.component';
import { DecisionsComponent } from './decisions/decisions.component';
import { TopNavComponent } from './decisions/top-nav/top-nav.component';
import { DecisionCardsComponent } from './decisions/decision-cards/decision-cards.component';
import { DecisionMenuComponent } from './decisions/decision-menu/decision-menu.component';
import { AuthService } from './auth.guard';
import { CardComponent } from './decisions/decision-cards/card/card.component';
import { TimeCardComponent } from './decisions/time-card-nav-bar/time-card/time-card.component';
import { TimeCardNavBarComponent } from './decisions/time-card-nav-bar/time-card-nav-bar.component';
import { FirmDetailsService } from './shared/services/firm-details-service';
import { UiService } from './shared/services/ui/ui.service';
import { MenuButtonComponent } from './decisions/decision-menu/menu-button/menu-button.component';
import { PmCellRendererComponent } from './product-management/pm-cell-renderer/pm-cell-renderer.component';
import { PmCellEditorComponent } from './product-management/pm-cell-editor/pm-cell-editor.component';
import { DecisionsModule } from './decisions/decisions.module';
import { ContextMenuComponent } from './context-menu/context-menu.component';
import { SpecCodeEditorComponent } from './product-management/spec-code-editor/spec-code-editor.component';
import { DebtPositionComponent } from './decisions/debt-position/debt-position.component';
import { RdCellRendererComponent } from './research-and-development/rd-cell-renderer/rd-cell-renderer.component';
import { RAndDCellEditorComponent } from './research-and-development/r-and-d-cell-editor/r-and-d-cell-editor.component';
import { FundTransferComponent } from './fund-transfer/fund-transfer.component';
import { CompanyReportsComponent } from './company-reports/company-reports.component';
import { MarketResearchReportsComponent } from './market-research-reports/market-research-reports.component';
import { ExtraMarketResearchReportsComponent } from './extra-market-research-reports/extra-market-research-reports.component';
import { TargetContributionComponent } from './target-contribution/target-contribution.component';
import { MailBoxComponent } from './mail-box/mail-box.component';
import { DecisionSupportComponent } from './decision-support/decision-support.component';
import { TemplateContractsComponent } from './template-contracts/template-contracts.component';
import { LicencingCellRendererComponent } from './licensing/licencing-cell-renderer/licencing-cell-renderer.component';
import { BackendInterceptor } from './shared/interceptors/backend.interceptor';
import { SpinnerComponent } from './spinner/spinner.component';
import { ErrorPopupComponent } from './error-popup/error-popup.component';
import { FundTransferService } from './shared/fund-transfer.service';
import { LicencingCellEditorComponent } from './licensing/licencing-cell-editor/licencing-cell-editor.component';

import { TargetContributionDataService } from './shared/services/target-contribution-data.service';
import { FTCellEditorComponent } from './ft-cell-editor/ft-cell-editor.component';
import { FtCellRendererComponent } from './ft-cell-renderer/ft-cell-renderer.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    ProductManagementComponent,
    ResearchAndDevelopmentComponent,
    SalesForceComponent,
    TechnicalForceComponent,
    LicensingComponent,
    CorporateCommunicationComponent,
    MarketResearchComponent,
    LoginComponent,
    PageNotFoundComponent,
    BudgetPopupComponent,
    DecisionsComponent,
    TopNavComponent,
    DecisionCardsComponent,
    DecisionMenuComponent,
    CardComponent,
    TimeCardComponent,
    TimeCardNavBarComponent,
    MenuButtonComponent,
    PmCellRendererComponent,
    PmCellEditorComponent,
    ContextMenuComponent,
    SpecCodeEditorComponent,
    DebtPositionComponent,
    RdCellRendererComponent,
    RAndDCellEditorComponent,
    FundTransferComponent,
    CompanyReportsComponent,
    MarketResearchReportsComponent,
    ExtraMarketResearchReportsComponent,
    TargetContributionComponent,
    MailBoxComponent,
    DecisionSupportComponent,
    TemplateContractsComponent,
    LicencingCellRendererComponent,
    SpinnerComponent,
    ErrorPopupComponent,
    LicencingCellEditorComponent,
    FTCellEditorComponent,
    FtCellRendererComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    AgGridModule,
    BrowserModule,
    FormsModule,
    DecisionsModule,
    ReactiveFormsModule,
    HttpClientModule,
  ],
  providers: [
    AuthService,
    FirmDetailsService,
    FundTransferService,
    TargetContributionDataService,
    UiService,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: BackendInterceptor,
      multi: true,
    },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
