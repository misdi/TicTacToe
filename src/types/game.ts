export type Player = 'X' | 'O' | null;
export type GameMode = 'pvp' | 'pve';
export type Difficulty = 'easy' | 'medium' | 'hard' | 'impossible';
export type GameStatus = 'playing' | 'won' | 'draw';

export interface GameState {
  board: Player[];
  currentPlayer: Player;
  gameStatus: GameStatus;
  winner: Player;
  winningLine: number[] | null;
  firstPlayer: Player;
  xColor: string;
  oColor: string;
  scores: {
    X: number;
    O: number;
    draws: number;
  };
}

export interface GameConfig {
  mode: GameMode;
  difficulty: Difficulty;
  playerXName: string;
  playerOName: string;
}