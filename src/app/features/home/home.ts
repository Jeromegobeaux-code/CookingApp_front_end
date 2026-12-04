import { Component } from '@angular/core';
import { ButtonDirective } from 'primeng/button';
@Component({
  imports: [ButtonDirective],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  userName: string = 'User';
}
