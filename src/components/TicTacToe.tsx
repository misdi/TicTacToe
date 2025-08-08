import React from 'react';
import { useEffect } from 'react';
import { GameBoard } from './GameBoard';
import { useGame } from '../hooks/useGame';
import { GameConfig } from '../types/game';
import { RotateCcw, Trophy, Home, Brain, Crown, Zap, Play } from 'lucide-react';

interface TicTacToeProps {
  config: GameConfig;
  onBackToMenu: () => void;
}

export const TicTacToe: React.FC<TicTacToeProps> = ({ config, onBackToMenu }) => {
  const { gameState, isAIThinking, makeMove, resetGame, newGame } = useGame(config);
  const [showCelebration, setShowCelebration] = React.useState(false);
  const [autoNextTimer, setAutoNextTimer] = React.useState<number | null>(null);

  // Handle winner celebration
  useEffect(() => {
    if (gameState.gameStatus === 'won') {
      setShowCelebration(true);
      const timer = setTimeout(() => setShowCelebration(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [gameState.gameStatus, gameState.winner]);

  // Auto next game for draws
  useEffect(() => {
    if (gameState.gameStatus === 'draw') {
      const timer = setTimeout(() => {
        resetGame();
      }, 2500);
      setAutoNextTimer(2500);
      
      const countdown = setInterval(() => {
        setAutoNextTimer(prev => prev ? prev - 100 : null);
      }, 100);
      
      return () => {
        clearTimeout(timer);
        clearInterval(countdown);
        setAutoNextTimer(null);
      };
    }
  }, [gameState.gameStatus, resetGame]);

  // Auto next game for wins
  useEffect(() => {
    if (gameState.gameStatus === 'won') {
      const timer = setTimeout(() => {
        resetGame();
      }, 3500);
      setAutoNextTimer(3500);
      
      const countdown = setInterval(() => {
        setAutoNextTimer(prev => prev ? prev - 100 : null);
      }, 100);
      
      return () => {
        clearTimeout(timer);
        clearInterval(countdown);
        setAutoNextTimer(null);
      };
    }
  }, [gameState.gameStatus, resetGame]);
  const getStatusMessage = () => {
    if (gameState.gameStatus === 'won' && gameState.winner) {
      const winnerName = gameState.winner === 'X' ? config.playerXName : config.playerOName;
      const seconds = autoNextTimer ? Math.ceil(autoNextTimer / 1000) : 0;
      return `${winnerName} Wins! Next game in ${seconds}s`;
    }
    if (gameState.gameStatus === 'draw') {
      const seconds = autoNextTimer ? Math.ceil(autoNextTimer / 1000) : 0;
      return `It's a Draw! Next game in ${seconds}s`;
    }
    if (isAIThinking) {
      return "AI is thinking...";
    }
    const currentPlayerName = gameState.currentPlayer === 'X' ? config.playerXName : config.playerOName;
    return `${currentPlayerName}'s turn`;
  };

  const getStatusIcon = () => {
    if (gameState.gameStatus === 'won') {
      return <Crown className="w-6 h-6 text-yellow-400 animate-bounce" />;
    }
    if (gameState.gameStatus === 'draw') {
      return <Zap className="w-5 h-5 text-purple-400 animate-pulse" />;
    }
    if (isAIThinking) {
      return <Brain className="w-5 h-5 text-blue-400 animate-pulse" />;
    }
    return <Play className="w-4 h-4 text-green-400" />;
  };

  const getStatusColor = () => {
    if (gameState.gameStatus === 'won') {
      return 'text-yellow-300 drop-shadow-lg';
    }
    if (gameState.gameStatus === 'draw') {
      return 'text-purple-300';
    }
    if (isAIThinking) {
      return 'text-blue-300';
    }
    return 'text-white';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-700 to-teal-600 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/5 rounded-full animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/5 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/3 rounded-full animate-spin" style={{ animationDuration: '20s' }} />
      </div>
      
      {/* Winner celebration overlay */}
      {showCelebration && gameState.gameStatus === 'won' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
          <div className="text-center animate-bounce">
            <Crown className="w-24 h-24 text-yellow-400 mx-auto mb-4 animate-spin" />
            <h2 className="text-6xl font-black text-yellow-300 drop-shadow-2xl animate-pulse">
              WINNER!
            </h2>
            <p className="text-2xl text-white mt-2 drop-shadow-lg">
              {gameState.winner === 'X' ? config.playerXName : config.playerOName}
            </p>
          </div>
          {/* Confetti effect */}
          <div className="absolute inset-0">
            {[...Array(50)].map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 bg-yellow-400 animate-ping"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 2}s`,
                  animationDuration: `${1 + Math.random()}s`
                }}
              />
            ))}
          </div>
        </div>
      )}

      <div className={`bg-white/15 backdrop-blur-xl rounded-3xl p-6 md:p-8 max-w-lg w-full shadow-2xl border-2 border-white/30 relative z-10 transition-all duration-500 ${
        gameState.gameStatus === 'won' ? 'scale-105 shadow-yellow-400/20' : 
        gameState.gameStatus === 'draw' ? 'scale-102 shadow-purple-400/20' : ''
      }`}>
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-black text-white mb-4 drop-shadow-lg">TicTacToe</h1>
          <div className={`flex items-center justify-center space-x-3 ${getStatusColor()} transition-all duration-300`}>
            {getStatusIcon()}
            <p className="text-xl font-bold">{getStatusMessage()}</p>
          </div>
        </div>

        {/* Scoreboard */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className={`bg-white/20 rounded-xl p-4 text-center border-2 border-white/30 transition-all duration-300 ${
            gameState.winner === 'X' ? 'bg-blue-400/30 border-blue-400 scale-105 shadow-lg shadow-blue-400/30' : 
            gameState.currentPlayer === 'X' && gameState.gameStatus === 'playing' ? 'ring-2 ring-white/50 ring-offset-2 ring-offset-transparent' : ''
          }`}>
            <div className="text-blue-400 text-2xl font-black drop-shadow-lg flex items-center justify-center space-x-2">
              <span>{gameState.scores.X}</span>
              {gameState.currentPlayer === 'X' && gameState.gameStatus === 'playing' && (
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
              )}
            </div>
            <div className="text-white/90 text-sm font-medium truncate flex items-center justify-center space-x-1">
              <span>{config.playerXName}</span>
              <span className="text-blue-300 font-black">✕</span>
            </div>
          </div>
          <div className="bg-white/20 rounded-xl p-4 text-center border-2 border-white/30">
            <div className="text-purple-400 text-2xl font-black drop-shadow-lg">{gameState.scores.draws}</div>
            <div className="text-white/90 text-sm font-medium">Draws</div>
          </div>
          <div className={`bg-white/20 rounded-xl p-4 text-center border-2 border-white/30 transition-all duration-300 ${
            gameState.winner === 'O' ? 'bg-teal-400/30 border-teal-400 scale-105 shadow-lg shadow-teal-400/30' : 
            gameState.currentPlayer === 'O' && gameState.gameStatus === 'playing' ? 'ring-2 ring-white/50 ring-offset-2 ring-offset-transparent' : ''
          }`}>
            <div className="text-teal-400 text-2xl font-black drop-shadow-lg flex items-center justify-center space-x-2">
              <span>{gameState.scores.O}</span>
              {gameState.currentPlayer === 'O' && gameState.gameStatus === 'playing' && (
                <div className="w-2 h-2 bg-teal-400 rounded-full animate-pulse" />
              )}
            </div>
            <div className="text-white/90 text-sm font-medium truncate flex items-center justify-center space-x-1">
              <span>{config.playerOName}</span>
              <span className="text-teal-300 font-black">○</span>
            </div>
          </div>
        </div>

        {/* Game Board */}
        <div className="mb-8">
          <GameBoard
            board={gameState.board}
            onCellClick={makeMove}
            winningLine={gameState.winningLine}
            disabled={gameState.gameStatus !== 'playing' || isAIThinking}
            gameStatus={gameState.gameStatus}
            winner={gameState.winner}
            xColor={gameState.xColor}
            oColor={gameState.oColor}
          />
        </div>

        {/* Game Controls */}
        <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
          <button
            onClick={resetGame}
            className="flex-1 py-4 px-6 bg-white/20 text-white font-bold rounded-xl transition-all duration-300 hover:bg-white/30 transform hover:scale-105 border-2 border-white/30 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Reset Game</span>
          </button>
          
          <button
            onClick={newGame}
            className="flex-1 py-4 px-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-black rounded-xl transition-all duration-300 hover:from-purple-700 hover:to-blue-700 transform hover:scale-105 shadow-xl hover:shadow-2xl flex items-center justify-center space-x-2"
          >
            <Trophy className="w-5 h-5" />
            <span>New Game</span>
          </button>
        </div>

        {/* Back to Menu */}
        <button
          onClick={onBackToMenu}
          className="w-full mt-6 py-3 px-4 text-white/80 font-bold rounded-xl transition-all duration-300 hover:text-white hover:bg-white/15 border-2 border-white/20 hover:border-white/40 flex items-center justify-center space-x-2 hover:scale-105"
        >
          <Home className="w-5 h-5" />
          <span>Back to Menu</span>
        </button>

        {/* Game Info */}
        {config.mode === 'pve' && (
          <div className="mt-6 text-center">
            <p className="text-white/70 text-sm font-medium">
              Difficulty: <span className={`capitalize font-bold ${
                config.difficulty === 'impossible' 
                  ? 'text-red-400 animate-pulse' 
                  : 'text-white'
              }`}>
                {config.difficulty === 'impossible' ? '💀 Impossible' : config.difficulty}
              </span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};