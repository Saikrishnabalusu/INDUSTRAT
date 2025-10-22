import {Component} from '@angular/core';
import {NavigationItem} from "../../shared/interfaces/navigation-item";
import {UiService} from "../../shared/services/ui/ui.service";
import {DecisionsViewType} from "../../shared/enums/decisions-view-type";
import {TOOLS} from "../../shared/constants/tools";
import {REPORTS} from "../../shared/constants/reports";
import {DECISIONS} from "../../shared/constants/decisiosns";

@Component({
  selector: 'app-decision-cards',
  templateUrl: './decision-cards.component.html',
  styleUrls: ['./decision-cards.component.css']
})
export class DecisionCardsComponent {

  // @Output() onCardClick = new EventEmitter<NavigationItem>();
  constructor(public uiService: UiService) {

  }

  public decisionsCardItems = DECISIONS
  public reportsCardItems = REPORTS
  public toolsCardItems = TOOLS

  onCardClick(navItem: NavigationItem) {
    this.uiService.decisionsViewType = DecisionsViewType.MENU
    this.uiService.activeNavItem = navItem
  }
}
