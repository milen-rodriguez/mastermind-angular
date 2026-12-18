import { Injectable, inject, signal } from '@angular/core';
import { UsersService } from './users.service';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { LoginRequest, UserRequest } from '../model/user.model';

@Injectable({ providedIn: 'root' })
export class AuthenticationService {
  private usersEndpoint = inject(UsersService);

  isAuthenticated = signal<boolean>(!!localStorage.getItem('auth_token'));

  saveUserSession(token: string, username: string): void {
    localStorage.setItem('auth_token', token);
    localStorage.setItem('auth_user', username);
    this.isAuthenticated.set(true);
  }

  logout(): void {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
    this.isAuthenticated.set(false);
  }

  getToken(): string | null {
    return localStorage.getItem('auth_token');
  }

  getUsername(): string | null {
    return this.isAuthenticated() ? localStorage.getItem('auth_user') : null;
  }

  login(login: LoginRequest): Observable<boolean> {
    return this.usersEndpoint.login(login).pipe(
      map((response) => {
        const token = response.headers.get('Authorization');
        if (token) {
          this.saveUserSession(token, login.username);
          return true;
        } else {
          return false;
        }
      }),
      catchError(() => of(false)),
    );
  }

  isUsernameTaken(username: string): Observable<boolean> {
    return this.usersEndpoint.getUserExists(username).pipe(
      map(() => true),
      catchError((error) => {
        if (error.status === 404) {
          return of(false);
        }
        return of(true);
      }),
    );
  }

  register(user: UserRequest): Observable<boolean> {
    return this.usersEndpoint.createUser(user);
  }
}
