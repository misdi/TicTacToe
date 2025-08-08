import { Player, Difficulty } from '../types/game';
import { checkWinner, isDraw, getAvailableMoves } from './gameLogic';

export class AIPlayer {
  private difficulty: Difficulty;

  constructor(difficulty: Difficulty) {
    this.difficulty = difficulty;
  }

  public makeMove(board: Player[], aiPlayer: Player): number {
    const availableMoves = getAvailableMoves(board);
    
    if (availableMoves.length === 0) return -1;

    switch (this.difficulty) {
      case 'easy':
        return this.getRandomMove(availableMoves);
      case 'medium':
        return Math.random() < 0.7 ? this.getBestMove(board, aiPlayer) : this.getRandomMove(availableMoves);
      case 'hard':
        return this.getBestMove(board, aiPlayer);
      case 'impossible':
        return this.getMinimaxMove(board, aiPlayer);
      default:
        return this.getRandomMove(availableMoves);
    }
  }

  private getRandomMove(availableMoves: number[]): number {
    return availableMoves[Math.floor(Math.random() * availableMoves.length)];
  }

  private getBestMove(board: Player[], aiPlayer: Player): number {
    const humanPlayer: Player = aiPlayer === 'X' ? 'O' : 'X';
    
    // Try to win
    for (const move of getAvailableMoves(board)) {
      const testBoard = [...board];
      testBoard[move] = aiPlayer;
      if (checkWinner(testBoard).winner === aiPlayer) {
        return move;
      }
    }

    // Block opponent from winning
    for (const move of getAvailableMoves(board)) {
      const testBoard = [...board];
      testBoard[move] = humanPlayer;
      if (checkWinner(testBoard).winner === humanPlayer) {
        return move;
      }
    }

    // Take center if available
    if (board[4] === null) {
      return 4;
    }

    // Take corners
    const corners = [0, 2, 6, 8];
    const availableCorners = corners.filter(corner => board[corner] === null);
    if (availableCorners.length > 0) {
      return availableCorners[Math.floor(Math.random() * availableCorners.length)];
    }

    // Take any available move
    const availableMoves = getAvailableMoves(board);
    return availableMoves[Math.floor(Math.random() * availableMoves.length)];
  }

  private getMinimaxMove(board: Player[], aiPlayer: Player): number {
    const humanPlayer: Player = aiPlayer === 'X' ? 'O' : 'X';
    let bestScore = -Infinity;
    let bestMove = -1;

    for (const move of getAvailableMoves(board)) {
      const testBoard = [...board];
      testBoard[move] = aiPlayer;
      const score = this.minimax(testBoard, 0, false, aiPlayer, humanPlayer);
      if (score > bestScore) {
        bestScore = score;
        bestMove = move;
      }
    }

    return bestMove;
  }

  private minimax(board: Player[], depth: number, isMaximizing: boolean, aiPlayer: Player, humanPlayer: Player): number {
    const { winner } = checkWinner(board);
    
    // Terminal states
    if (winner === aiPlayer) return 10 - depth;
    if (winner === humanPlayer) return depth - 10;
    if (isDraw(board)) return 0;

    if (isMaximizing) {
      let bestScore = -Infinity;
      for (const move of getAvailableMoves(board)) {
        const testBoard = [...board];
        testBoard[move] = aiPlayer;
        const score = this.minimax(testBoard, depth + 1, false, aiPlayer, humanPlayer);
        bestScore = Math.max(score, bestScore);
      }
      return bestScore;
    } else {
      let bestScore = Infinity;
      for (const move of getAvailableMoves(board)) {
        const testBoard = [...board];
        testBoard[move] = humanPlayer;
        const score = this.minimax(testBoard, depth + 1, true, aiPlayer, humanPlayer);
        bestScore = Math.min(score, bestScore);
      }
      return bestScore;
    }
  }
}