import { Component, inject } from '@angular/core';
import { UpdatesService } from '../../services/updates/updates';
import { Update } from "../../../../shared/components/update/update";

@Component({
  selector: 'app-updates',
  imports: [Update],
  templateUrl: './updates.html',
  styleUrl: './updates.scss'
})
export class Updates {
  updates = inject(UpdatesService).getUpdates();
}
