import { Component, inject } from '@angular/core';
import { Avatar } from 'primeng/avatar';
import { PIcon } from '@primeicons/angular/p-icon';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { NgOptimizedImage } from '@angular/common';
import { MenuItem } from 'primeng/api';
import { Menu } from 'primeng/menu';


@Component({
  imports: [PIcon, Avatar, RouterLink, NgOptimizedImage, Menu],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly items: MenuItem[] = [
    { label: 'Mon compte', icon: 'pi pi-user', routerLink: '/account' },
    { label: 'Paramètres', icon: 'pi pi-cog', routerLink: '/settings' },
    { separator: true },
    { label: 'Se déconnecter', icon: 'pi pi-sign-out', command: () => this.logout() },
  ];

  private logout(): void {
    this.auth.logout();
    this.auth.clearSession();
    this.router.navigate(['/login']);
  }
}
