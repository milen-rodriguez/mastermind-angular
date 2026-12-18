import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

const ALERTS: Record<string, { toastClass: string; message: string }> = {
  login: {
    toastClass: 'ntf-04a__toast--success',
    message: 'Login success.',
  },
  logout: {
    toastClass: 'ntf-04a__toast--info',
    message: 'Logout success',
  },
  registration: {
    toastClass: 'ntf-04a__toast--success',
    message: 'Account created successfully.',
  },
};

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  currentAlert = signal<{ toastClass: string; message: string } | null>(null);

  ngOnInit() {
    this.route.queryParamMap.subscribe((params) => {
      const alertKey = params.get('alert');
      if (alertKey && ALERTS[alertKey]) {
        this.currentAlert.set(ALERTS[alertKey]);
        setTimeout(() => {
          this.currentAlert.set(null);
        }, 3000);
      }
    });
  }

  redirectToPlay = () => {
    this.router.navigate(['/play']);
  };
}
