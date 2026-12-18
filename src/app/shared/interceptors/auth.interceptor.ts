import { inject } from '@angular/core';
import { HttpErrorResponse, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { catchError, tap, throwError } from 'rxjs';
import { AuthenticationService } from '../services/authentication.service';

export const AuthInterceptor: HttpInterceptorFn = (request, next) => {
  const authService = inject(AuthenticationService);
  const token = authService.getToken();

  if (!token) {
    return next(request);
  }

  const authHeader = token.startsWith('Bearer ') ? token : `Bearer ${token}`;

  const authenticatedRequest = request.clone({
    setHeaders: {
      Authorization: authHeader,
    },
  });

  return next(authenticatedRequest).pipe(
    tap((event) => {
      if (event instanceof HttpResponse) {
        const refreshedToken = event.headers.get('Authorization');
        const username = authService.getUsername();
        if (refreshedToken && username) {
          authService.saveUserSession(refreshedToken, username);
        }
      }
    }),
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        authService.logout();
      }
      return throwError(() => error);
    }),
  );
};
