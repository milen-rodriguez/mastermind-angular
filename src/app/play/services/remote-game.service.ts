import { inject, Injectable } from '@angular/core';
import { GameEngine, GameState, GameStatus, GuessResult } from './game-engine.model';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { GameCreationResponse, GameGuessResponse } from '../model/game-api.model';

@Injectable({ providedIn: 'root' })
export class RemoteGameService implements GameEngine {
  private http = inject(HttpClient);
  private baseUrl = 'http://fenw.etsisi.upm.es:4500/game';

  startGame(): Observable<GameState> {
    return this.http.post<GameCreationResponse>(this.baseUrl, {}).pipe(
      map((response: GameCreationResponse): GameState => {
        if (!response.created) {
          throw new Error('Could not start game.');
        }
        return {
          codeLength: 4,
          maxAttempts: 12,
          attemptsLeft: 12,
          status: 'playing',
        };
      }),
      catchError((error: HttpErrorResponse) => {
        if (error.status === 409) {
          return throwError(() => new Error('Challenge already initiated or already played.'));
        }
        if (error.status === 401) {
          return throwError(() => new Error('Session expired. Please sign in again.'));
        }
        return throwError(() => new Error('Server error. Please try again later'));
      }),
    );
  }

  makeGuess(guess: number[]): Observable<GuessResult> {
    return this.http.post<GameGuessResponse>(`${this.baseUrl}/attempt`, { guess }).pipe(
      map((response: GameGuessResponse): GuessResult => ({
        guess,
        blackPegs: response.black_pegs,
        whitePegs: response.white_pegs,
        attemptsLeft: response.remaining_attempts ?? 0,
        status: this.resolveStatus(response),
        score: response.score,
        message: response.message,
      })),
      catchError((error: HttpErrorResponse) => {
        if (error.status === 400) {
          return throwError(() => new Error('Invalid guess. Check the colors and positions.'));
        }
        if (error.status === 401) {
          return throwError(() => new Error('Session expired. Please sign in again.'));
        }
        if (error.status === 404) {
          return throwError(() => new Error('No active game found. Please start a new game.'));
        }
        if (error.status === 409) {
          return throwError(() => new Error('Game already finished or abandoned.'));
        }
        return throwError(() => new Error('Server error. Please try again later.'));
      }),
    );
  }

  private resolveStatus(response: GameGuessResponse): GameStatus {
    if (response.solved) {
      return 'won';
    }
    if (
      response.finished ||
      (response.remaining_attempts !== undefined && response.remaining_attempts <= 0)
    ) {
      return 'lost';
    }
    return 'playing';
  }
}
