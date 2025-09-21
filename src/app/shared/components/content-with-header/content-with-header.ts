import { Component, input, signal } from '@angular/core';
import { Button } from "../button/button";

@Component({
  selector: 'app-content-with-header',
  imports: [Button],
  templateUrl: './content-with-header.html',
  styleUrl: './content-with-header.scss'
})
export class ContentWithHeader {
  currentTab = signal<string>("חשמל");

  contentStyle = input({});
  title = input<string>("");
  additionalTitle = input<string>("");
  tabs = input<string[]>([]);
  // tabs = input<Array<{ text: string, action: () => {} }>>([]);
}
