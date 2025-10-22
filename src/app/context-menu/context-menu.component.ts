import {Component, ElementRef, EventEmitter, HostListener, Input, OnInit, Output} from '@angular/core';
import {Clipboard} from '@angular/cdk/clipboard';
import {EMPTY_PRODUCT} from "../shared/interfaces/product-details";
import {CellContextMenuEvent} from "ag-grid-community";
import {DecisionsDataService} from "../shared/services/decisions-data.service";

@Component({
  selector: 'app-context-menu',
  templateUrl: './context-menu.component.html',
  styleUrls: ['./context-menu.component.css']
})
export class ContextMenuComponent implements OnInit{

  @Input() menuEvent: any;
  @Input() menuSelector: any;
  @Input() menuItems: any;
  @Input() cellContextMenuEvent: any;
  @Input() copiedData: any;
  @Output() changeData = new EventEmitter<any>();

  isDisplayMenu = false;
  currentMenu:any = null;
  copiedData2: any = null;

  constructor(
    private elementRef: ElementRef,
    private clipboard: Clipboard,
    private decisionDataService: DecisionsDataService,
  ) {
    this.isDisplayMenu = false;
  }

  ngOnInit() {
    this.createMenu(this.menuEvent.clientX, this.menuEvent.clientY);
    this.menuSelector!.addEventListener('click', () => {
      if (this.currentMenu !== null) {
        this.currentMenu = null;
      }
    });
  }

  createMenu(x: string, y: string) {
    this.isDisplayMenu = true;
    if (this.elementRef.nativeElement) {
      this.currentMenu = this.elementRef.nativeElement.querySelector('.context-menu');
      this.currentMenu!.style.left = x + "px";
      this.currentMenu!.style.top = y + "px";
    }
  }

  closeMenu() {
    this.currentMenu = null;
  }

  @HostListener('document:click')
  documentClick(): void {
    this.isDisplayMenu = false;
  }

  @HostListener('window:onkeyup')
  escKeyClick(): void {
    this.isDisplayMenu = false;
  }

  onMenuClick(action: string) {

    switch (action) {
      case "copy":
        console.log("Copying data...");
        this.decisionDataService.copiedData = {...this.cellContextMenuEvent.node.data}
        let text = "";
        this.copiedData2 = {...this.cellContextMenuEvent.node.data};
        this.changeData.emit(this.copiedData2)
        console.log("Product data:", this.copiedData2);
        Object.entries(this.copiedData2).forEach(entry => {
          const [key, value] = entry;
          text += `${key}: ${value}\n`;
        });
        text += "\n";
        this.copyText(text.trim());
        break;

      case "paste":
        console.log("Pasting data...");
        console.log("Product data for paste:", this.copiedData);
        if (this.copiedData) {
          this.cellContextMenuEvent.node.setData(this.copiedData);
        }
        break;

      case "delete":
        console.log("Deleting data...");
        const shouldDelete = window.confirm('Are you sure you want to delete this information?');
        if (shouldDelete) {
          this.cellContextMenuEvent.node.setData({...EMPTY_PRODUCT});
        }
        break;

      default:
        break;
    }
  }


  copyText(text: string) {
    const pending = this.clipboard.beginCopy(text);
    let remainingAttempts = 3;
    const attempt = () => {
      const result = pending.copy();
      if (!result && --remainingAttempts) {
        setTimeout(attempt);
      } else {
        pending.destroy();
      }
    };
    attempt();
  }
}
