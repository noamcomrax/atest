import { Injectable } from '@angular/core';
import { eventsData } from '../../data/events.data';
import { EventType } from '../../types/events.type';

@Injectable({
  providedIn: 'root'
})
export class EventsService {
  protected events = eventsData;

  getEvents(): EventType[] {
    return this.events;
  }
}
