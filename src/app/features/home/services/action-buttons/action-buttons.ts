import { Injectable } from '@angular/core';
import { actionButtonsData } from '../../data/action-buttons.data';

@Injectable({
  providedIn: 'root'
})
export class ActionButtonsService {
  protected actionButtons = actionButtonsData;

  getActionButtons() {
    return this.actionButtons;
  }
}
