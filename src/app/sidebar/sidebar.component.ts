
import { Component } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {

  isCollapsed = false;

  navigation = [
    {
      label: 'Home',
      icon: 'house',
      route: '/home'
    },
    {
      label: 'My Library',
      icon: 'library',
      route: '/library'
    },
    {
      label: 'Reader',
      icon: 'book-open',
      route: '/reader'
    },
    {
      label: 'About',
      icon: 'info',
      route: '/about'
    }
  ];

  toggleSidebar(): void {
    this.isCollapsed = !this.isCollapsed;
  }

}
