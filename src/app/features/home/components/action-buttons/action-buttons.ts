import { Component, inject } from '@angular/core';

import { ActionButtonsService } from '../../services/action-buttons/action-buttons';
import { ActionButton } from "../../../../shared/components/action-button/action-button";

@Component({
  selector: 'app-action-buttons',
  imports: [ActionButton],
  templateUrl: './action-buttons.html',
  styleUrl: './action-buttons.scss'
})
export class ActionButtons {
  actionButtons = inject(ActionButtonsService).getActionButtons();
}
