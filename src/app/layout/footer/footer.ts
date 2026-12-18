import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NAV_ITEMS } from '../nav-items';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-footer',
  templateUrl: './footer.html',
})
export class Footer {
  protected readonly items = NAV_ITEMS;
}
