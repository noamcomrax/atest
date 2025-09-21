import { Component, input } from '@angular/core';
import { Icon } from "../icon/icon";

@Component({
  selector: 'app-button',
  imports: [Icon],
  templateUrl: './button.html',
  styleUrl: './button.scss'
})
export class Button {
  style = input({});
  text = input("");
  icon = input("");
  iconSize = input(16);
  iconColor = input("");
}
