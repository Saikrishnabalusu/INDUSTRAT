import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {DecisionsMenuModule} from "../decisions-menu/decisions-menu.module";
import {HomeRoutingModule} from "./home.routing.module";



@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    // DecisionsMenuModule,
    HomeRoutingModule
  ]
})
export class HomeModule { }
