import { Component } from '@angular/core';
import { ContentWithHeader } from "../../shared/components/content-with-header/content-with-header";
import { BannerBadge } from "./components/banner-badge/banner-badge";
import { PerformanceChart } from "./components/performance-chart/performance-chart";
import { ActionButtons } from "./components/action-buttons/action-buttons";
import { Updates } from "./components/updates/updates";
import { Events } from "./components/events/events";

@Component({
  selector: 'app-home',
  imports: [ContentWithHeader, BannerBadge, PerformanceChart, ActionButtons, Updates, Events],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  
}
