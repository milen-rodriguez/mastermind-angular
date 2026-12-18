import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Play } from './play/play';
import { Scores } from './scores/scores';
import { SignIn } from './signin/signin';
import { Register } from './register/register';
import { guestGuard } from './shared/guards/guest.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'play', component: Play },
  {
    path: 'scores',
    component: Scores,
  },
  {
    path: 'signin',
    component: SignIn,
    canActivate: [guestGuard],
  },
  {
    path: 'register',
    component: Register,
    canActivate: [guestGuard],
  },
  { path: '**', redirectTo: 'home' },
];
