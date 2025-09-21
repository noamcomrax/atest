import { Component, input } from '@angular/core';
import { Button } from "../button/button";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-update',
  imports: [CommonModule, Button],
  templateUrl: './update.html',
  styleUrl: './update.scss'
})
export class Update {
  title = input("");
  content = input("");
  status = input("");
  date = input(new Date());

  statusColors: { [key: string]: string } = {
    'טופל': 'var(--green-color)',
    'אושר': 'var(--yellow-color)',
    '': '#797979'
  }
}
