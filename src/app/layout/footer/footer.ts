import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { PIcon } from '@primeicons/angular/p-icon';
import { Home } from '@primeicons/angular/home';


@Component({
  selector: 'app-footer',
  imports: [ButtonModule, PIcon, Home],
  styleUrl: './footer.css',
  templateUrl: './footer.html',
})
export class Footer {}
