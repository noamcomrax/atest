import { AfterContentInit, Component, contentChild, contentChildren, effect, ElementRef, viewChild } from '@angular/core';
import { Button } from "../button/button";

@Component({
  selector: 'app-carousel',
  imports: [Button],
  templateUrl: './carousel.html',
  styleUrl: './carousel.scss'
})
export class Carousel implements AfterContentInit {
  itemEls = contentChildren('item', { descendants: true, read: ElementRef });
  carouselEl = viewChild('carousel', { read: ElementRef });

  showItems = 3;

  ngAfterContentInit() {
    const els = this.itemEls();

    const carouselEl = this.carouselEl();

    const width = carouselEl?.nativeElement.offsetWidth / this.showItems;

    els.forEach((elRef) => {
      console.log(width);
      elRef.nativeElement.style.width = `${width}px`;
    });
  }
}
