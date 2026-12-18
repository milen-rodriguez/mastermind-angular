import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { DurationPipe } from './pipes/duration.pipe';
import { ScoresService } from './services/scores.service';
import { Score } from './model/score.model';
import { AuthenticationService } from '../shared/services/authentication.service';

@Component({
  imports: [DatePipe, DurationPipe],
  selector: 'app-scores',
  styleUrl: './scores.css',
  templateUrl: './scores.html',
})
export class Scores {
  private authenticationService = inject(AuthenticationService);
  private scoresService = inject(ScoresService);

  isAuthenticated = this.authenticationService.isAuthenticated;
  globalScores = signal<Score[]>([]);
  userScores = signal<Score[]>([]);

  showError = signal(false);
  showUserScores = signal(false);

  ngOnInit() {
    this.scoresService.getScores().subscribe({
      next: (scores) => {
        this.globalScores.set(scores);
      },
      error: () => {
        this.showError.set(true);
      },
    });
    if (this.isAuthenticated()) {
      const username = this.authenticationService.getUsername();
      if (username) {
        this.scoresService.getScoresOfUser(username).subscribe({
          next: (userScores) => {
            this.userScores.set(userScores);
            this.showUserScores.set(true);
          },
          error: () => {
            this.showError.set(true);
          },
        });
      }
    }
  }
}
