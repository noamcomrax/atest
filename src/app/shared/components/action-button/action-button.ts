import { Component, input } from '@angular/core';
import { Icon } from "../icon/icon";

@Component({
  selector: 'app-action-button',
  imports: [Icon],
  templateUrl: './action-button.html',
  styleUrl: './action-button.scss'
})
export class ActionButton {
  actionName = input("");
  actionDescription = input("");
  actionColor = input("");
  icon = input("");
}
