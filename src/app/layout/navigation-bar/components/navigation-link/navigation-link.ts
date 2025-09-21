import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { Icon } from '../../../../shared/components/icon/icon';

@Component({
  selector: 'app-navigation-link',
  imports: [Icon, RouterLink, RouterLinkActive],
  templateUrl: './navigation-link.html',
  styleUrl: './navigation-link.scss'
})
export class NavigationLink {
  iconName = input<string>("");
  iconSize = input<number>(0);
  iconColor = input<string>("#000");
  linkTo = input<string>("");
  linkName = input<string>("");
}
