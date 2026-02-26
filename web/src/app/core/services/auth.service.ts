import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private isAuthenticated$ = new BehaviorSubject<boolean>(false);

  get authenticated$(): Observable<boolean> {
    return this.isAuthenticated$.asObservable();
  }

  get isLoggedIn(): boolean {
    return this.isAuthenticated$.value;
  }

  checkAuth(): void {
    const token = localStorage.getItem('yahoo_access_token');
    this.isAuthenticated$.next(!!token);
  }

  login(): void {
    window.location.href = 'http://localhost:3000/api/yahoo/auth';
  }

  logout(): void {
    localStorage.removeItem('yahoo_access_token');
    localStorage.removeItem('yahoo_refresh_token');
    this.isAuthenticated$.next(false);
  }

  setTokens(accessToken: string, refreshToken: string): void {
    localStorage.setItem('yahoo_access_token', accessToken);
    localStorage.setItem('yahoo_refresh_token', refreshToken);
    this.isAuthenticated$.next(true);
  }

  getAccessToken(): string | null {
    return localStorage.getItem('yahoo_access_token');
  }
}
