import { Observable } from 'rxjs';

export type GameStatus = 'idle' | 'playing' | 'won' | 'lost';

export interface GameState {
  codeLength: number;
  maxAttempts: number;
  attemptsLeft: number;
  status: GameStatus;
}

export interface GuessResult {
  guess: number[];
  blackPegs: number;
  whitePegs: number;
  attemptsLeft: number;
  status: GameStatus;
  score?: number;
  message?: string;
}

export interface GameColor {
  id: number;
  name: string;
}

export const GAME_COLORS: GameColor[] = [
  { id: 0, name: 'red' },
  { id: 1, name: 'green' },
  { id: 2, name: 'blue' },
  { id: 3, name: 'yellow' },
  { id: 4, name: 'white' },
];

export interface GameEngine {
  startGame(): Observable<GameState>;
  makeGuess(guess: number[]): Observable<GuessResult>;
}
