import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { GAME_COLORS, GameEngine, GameState, GameStatus, GuessResult } from './game-engine.model';

@Injectable({ providedIn: 'root' })
export class LocalGameService implements GameEngine {
  private static readonly POSITIONS = 4;
  private static readonly MAX_ATTEMPTS = 12;

  private secretCode: number[] = [];
  private attemptsUsed = 0;
  private status: GameStatus = 'idle';

  startGame(): Observable<GameState> {
    this.secretCode = this.generateSecretCode();
    this.attemptsUsed = 0;
    this.status = 'playing';

    return of({
      codeLength: LocalGameService.POSITIONS,
      maxAttempts: LocalGameService.MAX_ATTEMPTS,
      attemptsLeft: LocalGameService.MAX_ATTEMPTS,
      status: this.status,
    });
  }

  makeGuess(guess: number[]): Observable<GuessResult> {
    if (this.status !== 'playing') {
      return throwError(() => new Error('No active game. Please start a new game.'));
    }

    if (
      guess.length !== LocalGameService.POSITIONS ||
      guess.some((id) => id < 0 || id >= GAME_COLORS.length)
    ) {
      return throwError(
        () => new Error('Invalid guess. Check the number of positions and allowed colors.'),
      );
    }

    const secretUsed = [false, false, false, false];
    const guessUsed = [false, false, false, false];

    const blackPegs = this.evaluateBlack(guess, guessUsed, secretUsed);
    const whitePegs = this.evaluateWhites(guess, guessUsed, secretUsed);

    this.attemptsUsed++;
    const attemptsLeft = LocalGameService.MAX_ATTEMPTS - this.attemptsUsed;

    if (blackPegs === LocalGameService.POSITIONS) {
      this.status = 'won';
    } else if (attemptsLeft <= 0) {
      this.status = 'lost';
    }

    return of({
      guess: [...guess],
      blackPegs,
      whitePegs,
      attemptsLeft,
      status: this.status,
    });
  }

  private generateSecretCode(): number[] {
    const code: number[] = [];
    for (let i = 0; i < LocalGameService.POSITIONS; i++) {
      const randomIndex = Math.floor(Math.random() * GAME_COLORS.length);
      code.push(GAME_COLORS[randomIndex].id);
    }
    return code;
  }

  private evaluateBlack(guess: number[], guessUsed: boolean[], secretUsed: boolean[]): number {
    let black = 0;
    for (let i = 0; i < LocalGameService.POSITIONS; ++i) {
      if (guess[i] === this.secretCode[i]) {
        ++black;
        guessUsed[i] = true;
        secretUsed[i] = true;
      }
    }
    return black;
  }

  private evaluateWhites(guess: number[], guessUsed: boolean[], secretUsed: boolean[]): number {
    let whites = 0;
    for (let i = 0; i < LocalGameService.POSITIONS; ++i) {
      if (guessUsed[i]) continue;

      for (let j = 0; j < LocalGameService.POSITIONS; ++j) {
        if (secretUsed[j]) continue;

        if (guess[i] === this.secretCode[j]) {
          ++whites;
          secretUsed[j] = true;
          break;
        }
      }
    }
    return whites;
  }
}
