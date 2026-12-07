import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { PIcon } from '@primeicons/angular/p-icon';
import { Home } from '@primeicons/angular/home';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-footer',
  imports: [ButtonModule, PIcon, Home, RouterLink],
  styleUrl: './footer.css',
  templateUrl: './footer.html',
})
export class Footer {}
