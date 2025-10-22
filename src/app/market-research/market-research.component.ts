import { Component } from '@angular/core';

@Component({
  selector: 'app-market-research',
  templateUrl: './market-research.component.html',
  styleUrls: ['./market-research.component.css'],
})
export class MarketResearchComponent {
  Dropdown: string[] = [
    'No Information Required',
    'Aggregiate Information',
    'Geograpgic Segmentation',
    'Size Account Segmentation',
    'End User Segmentation',
    'Optimal Segmentation',
  ];
}
