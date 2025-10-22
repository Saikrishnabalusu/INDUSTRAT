import {Component} from '@angular/core';
import {sideNavBtnData, SideNavBtnData} from "../../shared/nav-btns-data/side-nav-btn-data";
import {Router} from "@angular/router";
import {AppRoutes} from "../../appRoutes";
import {NavigationItem} from "../../shared/interfaces/navigation-item";
import {UiService} from "../../shared/services/ui/ui.service";
import {Components} from "../../shared/enums/components";
import {GridValidationService} from "../../shared/services/validation/grid-validation.service";

@Component({
  selector: 'app-decision-menu',
  templateUrl: './decision-menu.component.html',
  styleUrls: ['./decision-menu.component.css']
})
export class DecisionMenuComponent {

  activeButton: string = this.getCurrentPathLastElement();
  sideNavBtns: SideNavBtnData[] = sideNavBtnData

  constructor(
    private router: Router,
    public uiService: UiService,
    public gridValidationService: GridValidationService
  ) {
    this.gridValidationService.navigationEvent.subscribe((btnData: NavigationItem) => {
      this.processNavigation(btnData)
    })
  }

  ngOnInit(){
    this.navigateToActiveItem(this.uiService.activeNavItem)
  }

  appRoutes = AppRoutes
  showBudgetPopup = false
  contentX = 400;
  contentY = 200;
  isMouseDown = false;
  initialX = 0;
  initialY = 0;

  onMouseDown(event: MouseEvent) {
    this.isMouseDown = true;
    this.initialX = event.clientX - this.contentX;
    this.initialY = event.clientY - this.contentY;
    document.addEventListener('mousemove', this.onMouseMove.bind(this));
    document.addEventListener('mouseup', this.onMouseUp.bind(this));
  }

  onMouseMove(event: MouseEvent) {
    if (this.isMouseDown) {
      this.contentX = event.clientX - this.initialX;
      this.contentY = event.clientY - this.initialY;
    }
  }

  onMouseUp() {
    this.isMouseDown = false;
    document.removeEventListener('mousemove', this.onMouseMove.bind(this));
    document.removeEventListener('mouseup', this.onMouseUp.bind(this));
  }

  getCurrentPathLastElement(): string {
    return this.router.url.slice(1);
  }

  emitValidationEventToProcessNavigation(event: NavigationItem) {
    switch (this.uiService.activeNavItem.componentName) {
      case Components.PRODUCT_MANAGEMENT:
        this.gridValidationService.emitProductManagementGridValidationEvent(event)
        break
      case Components.RESEARCH_AND_DEVELOPMENT:
        this.gridValidationService.emitRAndDGridValidationEvent(event)
        break
      case Components.SALES_FORCE:
        this.gridValidationService.emitSalesForceGridValidationEvent(event)
        break
      case Components.TECHNICAL_FORCE:
        this.gridValidationService.emitTechnicalForceGridValidationEvent(event)
        break
      case Components.CORPORATE_COMMUNICATION:
        this.gridValidationService.emitCorporateCommunicationsValidationEvent(event)
        break
      case Components.LICENSING:
        this.gridValidationService.emitLicencingGridValidationEvent(event)
        break
      default:
        this.gridValidationService.emitNavigationEvent(event)
    }
  }

  processNavigation(btnData: NavigationItem) {
    let activeComponent = this.uiService.activeNavItem.componentName
    let isNavigationAllowed: boolean = this.gridValidationService.getComponentValidation(activeComponent)
    if(isNavigationAllowed) {
      this.navigateToActiveItem(btnData)
    }
  }

  navigateToActiveItem(btnData: NavigationItem) {
    if(btnData.componentName == Components.BUDGET_REPORT) {
      this.displayBudgetPopup()
    }else{
      this.uiService.activeNavItem = btnData
      this.router.navigate([btnData.route]).then(r => {
        return r;
      })
    }
  }

  displayBudgetPopup(){
    this.showBudgetPopup = !this.showBudgetPopup
  }
}
