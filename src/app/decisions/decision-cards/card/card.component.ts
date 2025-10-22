import {Component, Input} from '@angular/core';
import {EMPTY_NAVIGATION_ITEM, NavigationItem} from "../../../shared/interfaces/navigation-item";

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.css']
})
export class CardComponent {

  @Input() card: NavigationItem = EMPTY_NAVIGATION_ITEM
}
