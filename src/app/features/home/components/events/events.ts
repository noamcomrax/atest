import { Component, inject } from '@angular/core';
import { Event } from "../../../../shared/components/event/event";
import { Carousel } from "../../../../shared/components/carousel/carousel";
import { ContentWithHeader } from "../../../../shared/components/content-with-header/content-with-header";
import { EventsService } from '../../services/events/events';

@Component({
  selector: 'app-events',
  imports: [Event, ContentWithHeader, Carousel],
  templateUrl: './events.html',
  styleUrl: './events.scss'
})
export class Events {
  events = inject(EventsService).getEvents();
}
