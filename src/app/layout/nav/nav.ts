import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NAV_ITEMS } from '../nav-items';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-nav',
  templateUrl: './nav.html',
})
export class Nav {
  protected readonly items = NAV_ITEMS;
}
