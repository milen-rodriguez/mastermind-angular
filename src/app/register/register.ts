import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthenticationService } from '../shared/services/authentication.service';
import { LoginRequest, UserRequest } from '../shared/model/user.model';
import { passwordMatchValidator } from '../shared/validators/password-match.validator';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {
  private authenticationService = inject(AuthenticationService);
  private formBuilder = inject(NonNullableFormBuilder);
  private router = inject(Router);

  showInvalidUsername = signal(false);
  showErrorFeedback = signal(false);

  registerForm = this.formBuilder.group(
    {
      username: ['', [Validators.required, Validators.maxLength(8)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      passwordConfirmation: ['', [Validators.required]],
    },
    { validators: passwordMatchValidator },
  );

  register() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    const { username, email, password } = this.registerForm.getRawValue();
    const user: UserRequest = {
      username: username,
      email: email,
      password: password,
    };

    this.authenticationService.register(user).subscribe({
      next: () => {
        const login: LoginRequest = {
          username,
          password,
        };
        this.authenticationService.login(login).subscribe({
          next: () => {
            this.router.navigate(['/home'], { queryParams: { alert: 'registration' } });
          },
          error: () => {
            this.showErrorFeedback.set(true);
          },
        });
      },
      error: () => {
        this.showErrorFeedback.set(true);
      },
    });
  }

  validateUsername(): void {
    const { username } = this.registerForm.getRawValue();
    if (!username.trim()) {
      this.showInvalidUsername.set(false);
      return;
    }
    this.authenticationService.isUsernameTaken(username).subscribe((isTaken) => {
      if (isTaken) {
        this.showInvalidUsername.set(isTaken);
      } else {
        this.showInvalidUsername.set(false);
      }
    });
  }
}
