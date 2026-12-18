import { Component, inject, signal } from '@angular/core';
import { AuthenticationService } from '../shared/services/authentication.service';
import { GAME_COLORS, GameEngine, GameState, GuessResult } from './services/game-engine.model';
import { LocalGameService } from './services/local-game.service';
import { RemoteGameService } from './services/remote-game.service';

@Component({
  imports: [],
  selector: 'app-play',
  styleUrl: './play.css',
  templateUrl: './play.html',
})
export class Play {
  private authService = inject(AuthenticationService);
  private localGame = inject(LocalGameService);
  private remoteGame = inject(RemoteGameService);

  private engine!: GameEngine;

  readonly colors = GAME_COLORS;
  readonly slots = [0, 1, 2, 3];

  gameState = signal<GameState | null>(null);
  currentGuess = signal<number[]>([]);
  history = signal<GuessResult[]>([]);
  errorMessage = signal('');
  resultMessage = signal('');

  startGame(): void {
    this.engine = this.authService.isAuthenticated() ? this.remoteGame : this.localGame;

    this.currentGuess.set([]);
    this.history.set([]);
    this.errorMessage.set('');
    this.resultMessage.set('');

    this.engine.startGame().subscribe({
      next: (state) => this.gameState.set(state),
      error: (err: Error) => this.errorMessage.set(err.message),
    });
  }

  pickColor(colorId: number): void {
    const state = this.gameState();
    if (!state || state.status !== 'playing') return;
    if (this.currentGuess().length >= state.codeLength) return;

    this.currentGuess.update((guess) => [...guess, colorId]);
  }

  undoColor(): void {
    this.currentGuess.update((guess) => guess.slice(0, -1));
  }

  submitGuess(): void {
    const state = this.gameState();
    if (!state || state.status !== 'playing') return;
    if (this.currentGuess().length !== state.codeLength) return;

    this.errorMessage.set('');

    this.engine.makeGuess(this.currentGuess()).subscribe({
      next: (result) => {
        this.history.update((prev) => [result, ...prev]);
        this.currentGuess.set([]);
        this.gameState.set({
          ...state,
          attemptsLeft: result.attemptsLeft,
          status: result.status,
        });

        if (result.status === 'won') {
          this.resultMessage.set(
            result.score !== undefined ? `You won! Score: ${result.score}` : 'You won!',
          );
        } else if (result.status === 'lost') {
          this.resultMessage.set(result.message ?? 'Game over! No attempts left.');
        }
      },
      error: (err: Error) => this.errorMessage.set(err.message),
    });
  }

  getColorName(colorId: number): string {
    return GAME_COLORS[colorId]?.name ?? '';
  }

  getSlotClass(index: number): string {
    const colorId = this.currentGuess()[index];
    if (colorId === undefined) {
      return 'mm-slot';
    }
    return `mm-slot filled ${this.getColorName(colorId)}`;
  }

  getFeedbackPegs(result: GuessResult): string[] {
    const pegs: string[] = [];
    for (let i = 0; i < result.blackPegs; i++) pegs.push('black');
    for (let i = 0; i < result.whitePegs; i++) pegs.push('white');
    while (pegs.length < 4) pegs.push('none');
    return pegs;
  }
}
