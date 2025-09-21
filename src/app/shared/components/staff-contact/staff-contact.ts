import { Component, input } from '@angular/core';
import { Button } from "../button/button";

@Component({
  selector: 'app-staff-contact',
  imports: [Button],
  templateUrl: './staff-contact.html',
  styleUrl: './staff-contact.scss'
})
export class StaffContact {
  image = input("");
  name = input("");
  role = input("");
}
