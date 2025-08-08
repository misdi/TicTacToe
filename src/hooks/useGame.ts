import { useState, useCallback, useEffect } from 'react';
import { GameState, Player, GameConfig } from '../types/game';
import { checkWinner, isDraw } from '../utils/gameLogic';
import { AIPlayer } from '../utils/aiPlayer';
import { useAudio } from './useAudio';

export const useGame = (config: GameConfig) => {
  const { playMoveSound, playWinSound, playDrawSound, playAIThinkingSound } = useAudio();
  
  const [gameState, setGameState] = useState<GameState>({
    board: Array(9).fill(null),
    currentPlayer: 'X',
    gameStatus: 'playing',
    winner: null,
    winningLine: null,
    firstPlayer: 'X',
    xColor: 'from-blue-400 to-blue-600',
    oColor: 'from-teal-400 to-teal-600',
    scores: { X: 0, O: 0, draws: 0 }
  });

  const [isAIThinking, setIsAIThinking] = useState(false);
  const [aiPlayer] = useState(() => new AIPlayer(config.difficulty));

  // Handle AI first move
  useEffect(() => {
    if (config.mode === 'pve' && 
        gameState.currentPlayer === 'O' && 
        gameState.gameStatus === 'playing' && 
        gameState.board.every(cell => cell === null) && 
        !isAIThinking) {
      
      setIsAIThinking(true);
      playAIThinkingSound();
      
      setTimeout(() => {
        const aiMoveIndex = aiPlayer.makeMove(gameState.board, 'O');
        if (aiMoveIndex !== -1) {
          playMoveSound();
          
          const newBoard = [...gameState.board];
          newBoard[aiMoveIndex] = 'O';
          
          setGameState(prev => ({
            ...prev,
            board: newBoard,
            currentPlayer: 'X'
          }));
        }
        setIsAIThinking(false);
      }, 1000);
    }
  }, [gameState.currentPlayer, gameState.gameStatus, gameState.board, config.mode, isAIThinking, aiPlayer, playAIThinkingSound, playMoveSound]);

  const makeMove = useCallback((index: number) => {
    if (gameState.board[index] || gameState.gameStatus !== 'playing' || isAIThinking) {
      return;
    }

    playMoveSound();

    const newBoard = [...gameState.board];
    newBoard[index] = gameState.currentPlayer;

    const { winner, winningLine } = checkWinner(newBoard);
    const isDrawGame = isDraw(newBoard);
    
    let newGameStatus: 'playing' | 'won' | 'draw' = 'playing';
    let newScores = { ...gameState.scores };

    if (winner) {
      newGameStatus = 'won';
      newScores[winner] += 1;
      playWinSound();
    } else if (isDrawGame) {
      newGameStatus = 'draw';
      newScores.draws += 1;
      playDrawSound();
    }

    setGameState(prev => ({
      ...prev,
      board: newBoard,
      currentPlayer: prev.currentPlayer === 'X' ? 'O' : 'X',
      gameStatus: newGameStatus,
      winner,
      winningLine,
      scores: newScores
    }));

    // Handle AI move if in AI mode and game is not over
    if (config.mode === 'pve' && gameState.currentPlayer === 'X' && newGameStatus === 'playing') {
      setIsAIThinking(true);
      playAIThinkingSound();
      
      setTimeout(() => {
        const aiMoveIndex = aiPlayer.makeMove(newBoard, 'O');
        if (aiMoveIndex !== -1) {
          const aiBoard = [...newBoard];
          aiBoard[aiMoveIndex] = 'O';
          
          const { winner: aiWinner, winningLine: aiWinningLine } = checkWinner(aiBoard);
          const aiIsDrawGame = isDraw(aiBoard);
          
          let aiGameStatus: 'playing' | 'won' | 'draw' = 'playing';
          let aiScores = { ...newScores };

          if (aiWinner) {
            aiGameStatus = 'won';
            aiScores[aiWinner] += 1;
            playWinSound();
          } else if (aiIsDrawGame) {
            aiGameStatus = 'draw';
            aiScores.draws += 1;
            playDrawSound();
          }

          setGameState(prev => ({
            ...prev,
            board: aiBoard,
            currentPlayer: 'X',
            gameStatus: aiGameStatus,
            winner: aiWinner,
            winningLine: aiWinningLine,
            scores: aiScores
          }));
        }
        setIsAIThinking(false);
      }, 1000);
    }
  }, [gameState.board, gameState.currentPlayer, gameState.gameStatus, isAIThinking, config.mode, aiPlayer, playMoveSound, playWinSound, playDrawSound, playAIThinkingSound]);

  const resetGame = useCallback(() => {
    const newFirstPlayer: Player = gameState.firstPlayer === 'X' ? 'O' : 'X';
    
    setGameState(prev => ({
      ...prev,
      board: Array(9).fill(null),
      currentPlayer: newFirstPlayer,
      gameStatus: 'playing',
      winner: null,
      winningLine: null,
      firstPlayer: newFirstPlayer
    }));
    setIsAIThinking(false);
  }, [gameState.firstPlayer]);

  const newGame = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      board: Array(9).fill(null),
      currentPlayer: 'X',
      gameStatus: 'playing',
      winner: null,
      winningLine: null,
      firstPlayer: 'X',
      scores: { X: 0, O: 0, draws: 0 }
    }));
    setIsAIThinking(false);
  }, []);

  return {
    gameState,
    isAIThinking,
    makeMove,
    resetGame,
    newGame
  };
};