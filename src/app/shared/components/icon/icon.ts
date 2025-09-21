import { CommonModule } from '@angular/common';
import { Component, input, OnInit } from '@angular/core';
import { MatIconModule, MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-icon',
  imports: [CommonModule, MatIconModule],
  templateUrl: './icon.html',
  styleUrl: './icon.scss'
})
export class Icon implements OnInit {
  name = input<string>("");
  size = input<number>(16);
  color = input<string>("#000");

  private icons: { [key: string]: string } = {
    home: "assets/icons/home.svg",
    people: "assets/icons/people.svg",
    identitycard: "assets/icons/identitycard.svg",
    tool: "assets/icons/tool.svg",
    buildings: "assets/icons/buildings.svg",
    calendar: "assets/icons/calendar.svg",
    bell: "assets/icons/bell.svg",
    locationpin: "assets/icons/locationpin.svg",
    phone: "assets/icons/phone.svg",
    envelope: "assets/icons/envelope.svg",
    weight: "assets/icons/weight.svg",
    shield: "assets/icons/shield.svg",
    bicycle: "assets/icons/bicycle.svg",
    accessibility: "assets/icons/accessibility.svg",
    building: "assets/icons/building.svg",
    car: "assets/icons/car.svg",
    coffee: "assets/icons/coffee.svg",
    cable: "assets/icons/cable.svg",
    person: "assets/icons/person.svg",
    logout: "assets/icons/logout.svg",
    carforward: "assets/icons/carforward.svg",
    arrowright: "assets/icons/arrowright.svg",
    arrowleft: "assets/icons/arrowleft.svg",
  }

  constructor(
    private matIconRegistery: MatIconRegistry,
    private domSanitizer: DomSanitizer,
  ) {}

  ngOnInit(): void {
    if (this.icons[this.name()]) {
      this.matIconRegistery.addSvgIcon(
        this.name(),
        this.domSanitizer.bypassSecurityTrustResourceUrl(this.icons[this.name()])
      );
    } else {
      console.warn(`Icon "${this.name()}" is not registered in icons map.`);
    }
  }
}
