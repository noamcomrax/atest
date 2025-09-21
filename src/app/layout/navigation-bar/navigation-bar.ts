import { Component } from '@angular/core';

import { Logo } from '../../shared/components/logo/logo';
import { NavigationLink } from './components/navigation-link/navigation-link';
import { NavItem } from '../../types/nav-item.type';
import { Notifications } from "./components/notifications/notifications";
import { ProfileMenu } from "./components/profile-menu/profile-menu";

@Component({
  selector: 'app-navigation-bar',
  imports: [Logo, NavigationLink, Notifications, ProfileMenu],
  templateUrl: './navigation-bar.html',
  styleUrl: './navigation-bar.scss'
})
export class NavigationBar {
  navItems: NavItem[] = [
    { linkName: 'ראשי', linkTo: '/', iconName: 'home' },
    { linkName: 'עובדים מורשים', linkTo: '/people', iconName: 'people' },
    { linkName: 'אורחים מוזמנים', linkTo: '/identitycard', iconName: 'identitycard' },
    { linkName: 'עובדים מורשים', linkTo: '/tool', iconName: 'tool' },
    { linkName: 'אורחים מוזמנים', linkTo: '/buildings', iconName: 'buildings' },
    { linkName: 'עובדים מורשים', linkTo: '/calendar', iconName: 'calendar' }
  ];
}
