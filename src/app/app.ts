/*
 * TODO:
 * - Switch dimensions to rem.
 * */
import { Component } from '@angular/core';
import { MenubarModule } from 'primeng/menubar';
import { MenuItem } from 'primeng/api';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { AppHandler } from '@services/app-handler/app-handler';
import { StateProps } from '@interfaces/state-props';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MenubarModule, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  menu: MenuItem[] = this.getMenuItems();
  title: string = '';
  state: StateProps;

  constructor(private router: Router, private appHandler: AppHandler) {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.updateMenu(event.urlAfterRedirects);
      }
    });

    this.state = appHandler.emptyState();

    this.appHandler.statusMessage$.subscribe(props => {
      this.state = props;
    });

    this.appHandler.title$.subscribe(title => {
      this.title = title;
    })
  }

  updateMenu(url: string) {
    this.menu = this.getMenuItems();

    if (url === '/products') {
      this.menu = [
        ...this.menu,
        {
          label: 'Nuevo<br>Producto',
          routerLink: ['/products/create'],
          escape: false,
          styleClass: 'toolbar-button toolbar-extra-button',
          icon: 'pi pi-box',
        },
      ];
    }
  }

  getMenuItems(): MenuItem[] {
    return [
      {
        label: 'Ventas',
        routerLink: ['/sales'],
        styleClass: 'toolbar-button',
        icon: 'pi pi-shopping-bag',
      },
      {
        label: 'Productos',
        routerLink: ['/products'],
        styleClass: 'toolbar-button',
        icon: 'pi pi-box',
      },
      {
        label: 'Contacto',
        routerLink: ['/contacto'],
        styleClass: 'toolbar-button',
        icon: 'pi pi-envelope',
      },
    ];
  }
}
