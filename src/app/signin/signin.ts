import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthenticationService } from '../shared/services/authentication.service';
import { forkJoin, timer } from 'rxjs';
import { LoginRequest } from '../shared/model/user.model';

@Component({
  imports: [FormsModule],
  selector: 'app-signin',
  styleUrl: './signin.css',
  templateUrl: './signin.html',
})
export class SignIn {
  private authService = inject(AuthenticationService);
  private router = inject(Router);

  isLoading = signal(false);
  errorMessage = signal('');

  onLogin(username: string, password: string) {
    this.isLoading.set(true);
    this.errorMessage.set('');
    const login: LoginRequest = {
      username,
      password,
    };
    forkJoin({
      success: this.authService.login(login),
      timeout: timer(1000),
    }).subscribe({
      next: ({ success }) => {
        this.isLoading.set(false);
        if (success) {
          this.router.navigate(['/home'], { queryParams: { alert: 'login' } });
        } else {
          this.errorMessage.set('Invalid credentials. Please try again.');
        }
      },
      error: () => {
        this.isLoading.set(false);
        this.errorMessage.set('There was an error. Please try later.');
      },
    });
  }
}
