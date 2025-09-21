import { Injectable } from '@angular/core';
import { updatesData } from '../../data/updates.data';
import { UpdateType } from '../../types/updates.type';

@Injectable({
  providedIn: 'root'
})
export class UpdatesService {
  protected updates = updatesData;

  getUpdates(): UpdateType[] {
    return this.updates;
  }
}
