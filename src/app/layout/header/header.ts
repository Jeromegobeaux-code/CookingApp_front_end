import { Component, inject } from '@angular/core';
import { Avatar } from 'primeng/avatar';
import { PIcon } from '@primeicons/angular/p-icon';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';


@Component({
  imports: [PIcon, Avatar, RouterLink],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  auth = inject(AuthService);
}
