import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthenticationService } from '../shared/services/authentication.service';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  private authenticationService = inject(AuthenticationService);
  private router = inject(Router);

  isAuthenticated = this.authenticationService.isAuthenticated;

  onLogout() {
    this.authenticationService.logout();
    this.router.navigate(['/home'], { queryParams: { alert: 'logout' } });
  }
}
