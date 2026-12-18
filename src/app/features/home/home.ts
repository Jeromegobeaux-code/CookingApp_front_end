import { Component } from '@angular/core';
import { Button, ButtonDirective } from 'primeng/button';
import { Card } from 'primeng/card';
@Component({
  imports: [ButtonDirective, Card, Button],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  userName: string = 'User';
}
