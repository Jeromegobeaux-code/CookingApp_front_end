import { HttpClient } from '@angular/common/http';
import { Service, inject, signal, computed, PLATFORM_ID } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { jwtDecode } from 'jwt-decode';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';
import { isPlatformBrowser } from '@angular/common';


interface AuthResponse {
  token: string;
}
interface JwtPayload {
  sub: string;
  role?: string;
  roles?: string[];
  exp: number;
}

const TOKEN_KEY = 'auth_token';

@Service()
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  private token = signal<string | null>(this.isBrowser ? localStorage.getItem(TOKEN_KEY) : null);

  readonly isLoggedIn = computed(() => {
    const t = this.token();
    return !!t && !this.isExpired(t);
  });

  readonly user = computed(() => {
    const t = this.token();
    return t ? this.decode(t) : null;
  });

  readonly roles = computed(() => {
    const u = this.user();
    if (!u) return [];
    return u.roles ?? (u.role ? [u.role] : []);
  });

  login(email: string, password: string): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${environment.API}/auth/login`, { email, password })
      .pipe(tap((res) => this.setToken(res.token)));
  }

  register(email: string, password: string): Observable<unknown> {
    return this.http.post(`${environment.API}/auth/register`, { email, password });
  }

  logout(): void {
    if (this.isBrowser) localStorage.removeItem(TOKEN_KEY);
    this.token.set(null);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return this.token();
  }

  hasRole(role: string): boolean {
    return this.roles().includes(role) || this.roles().includes(`ROLE_${role}`);
  }

  private setToken(token: string): void {
    if (this.isBrowser) localStorage.setItem(TOKEN_KEY, token);
    this.token.set(token);
  }

  private decode(token: string): JwtPayload | null {
    try {
      return jwtDecode<JwtPayload>(token);
    } catch {
      return null;
    }
  }

  private isExpired(token: string): boolean {
    const payload = this.decode(token);
    return !payload || payload.exp * 1000 < Date.now();
  }
}
