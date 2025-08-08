import { Player } from '../types/game';

export const WINNING_COMBINATIONS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6] // diagonals
];

export const checkWinner = (board: Player[]): { winner: Player; winningLine: number[] | null } => {
  for (const combination of WINNING_COMBINATIONS) {
    const [a, b, c] = combination;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], winningLine: combination };
    }
  }
  return { winner: null, winningLine: null };
};

export const isDraw = (board: Player[]): boolean => {
  return board.every(cell => cell !== null) && !checkWinner(board).winner;
};

export const getAvailableMoves = (board: Player[]): number[] => {
  return board.map((cell, index) => cell === null ? index : -1).filter(index => index !== -1);
};

export const isGameOver = (board: Player[]): boolean => {
  return !!checkWinner(board).winner || isDraw(board);
};

export const isBoardFull = (board: Player[]): boolean => {
  return board.every(cell => cell !== null);
};