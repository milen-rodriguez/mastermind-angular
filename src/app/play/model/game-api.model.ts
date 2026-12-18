export interface GameCreationResponse {
  created: boolean;
}

export interface GameGuessResponse {
  black_pegs: number;
  white_pegs: number;
  solved?: boolean;
  attempts_used?: number;
  elapsed_seconds?: number;
  score?: number;
  finished?: boolean;
  message?: string;
  attempt_number?: number;
  remaining_attempts?: number;
}

export interface GameGuessRequest {
  guess: number[];
}
