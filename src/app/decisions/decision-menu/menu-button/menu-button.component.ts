import {Component, EventEmitter, Input, Output} from '@angular/core';
import {EMPTY_NAVIGATION_ITEM, NavigationItem} from "../../../shared/interfaces/navigation-item";
import {UiService} from "../../../shared/services/ui/ui.service";
import {Router} from "@angular/router";

@Component({
  selector: 'app-menu-button',
  templateUrl: './menu-button.component.html',
  styleUrls: ['./menu-button.component.css']
})
export class MenuButtonComponent {

  @Input() btnData: NavigationItem = EMPTY_NAVIGATION_ITEM
  @Output() onNavButtonClick: EventEmitter<NavigationItem> = new EventEmitter<NavigationItem>();

  constructor(public uiService: UiService, private router: Router) {

  }

  valueMatchesExistingData(): boolean {
    return this.btnData === this.uiService.activeNavItem
  }

  // navigateToActiveNavItem(btnData: NavigationItem) {
  //   this.router.navigate([btnData.route]).then(r => {
  //     return r;
  //   })
  // }

  setActiveItem(btnData: NavigationItem) {
    // this.uiService.activeNavItem = btnData
    this.onNavButtonClick.emit(btnData)
  }

}
