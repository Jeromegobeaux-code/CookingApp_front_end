import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Header } from './layout/header/header';
import { Nav } from './layout/nav/nav';
import { Footer } from './layout/footer/footer';
import { Drawer } from 'primeng/drawer';
import { Sidebar } from 'primeng/sidebar';

@Component({
  imports: [RouterOutlet, Header, Nav, Footer, Drawer, Sidebar, RouterLink],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('front-end');
}
