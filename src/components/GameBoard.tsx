import React from 'react';
import { Player, GameStatus } from '../types/game';
import { useAudio } from '../hooks/useAudio';

interface GameBoardProps {
  board: Player[];
  onCellClick: (index: number) => void;
  winningLine: number[] | null;
  disabled?: boolean;
  gameStatus: GameStatus;
  winner: Player;
  xColor: string;
  oColor: string;
}

export const GameBoard: React.FC<GameBoardProps> = ({ 
  board, 
  onCellClick, 
  winningLine, 
  disabled = false,
  gameStatus,
  winner,
  xColor,
  oColor
}) => {
  const { playErrorSound } = useAudio();

  const handleCellClick = (index: number) => {
    if (disabled || board[index]) {
      playErrorSound();
      return;
    }
    onCellClick(index);
  };

  const getCellClasses = (index: number, cell: Player) => {
    const isWinningCell = winningLine?.includes(index);
    const isEmpty = !cell;
    
    let baseClasses = `
      relative w-full h-full rounded-2xl transition-all duration-300 transform
      border-4 backdrop-blur-sm overflow-hidden group
      flex items-center justify-center
    `;

    if (isEmpty && !disabled) {
      baseClasses += `
        border-white/40 bg-white/10 hover:bg-white/25 hover:border-white/60
        hover:scale-105 hover:shadow-xl hover:shadow-white/20
        cursor-pointer active:scale-95
      `;
    } else if (isEmpty && disabled) {
      baseClasses += `
        border-white/20 bg-white/5 cursor-not-allowed opacity-60
      `;
    } else {
      baseClasses += `
        border-white/50 bg-white/15 shadow-lg
        ${isWinningCell ? 'animate-pulse bg-gradient-to-br from-yellow-400/30 to-orange-400/30 border-yellow-400/70 shadow-yellow-400/30' : ''}
      `;
    }

    return baseClasses;
  };

  const renderSymbol = (cell: Player, index: number) => {
    if (!cell) return null;

    const isWinningCell = winningLine?.includes(index);
    const symbolClasses = `
      font-black text-6xl md:text-7xl drop-shadow-2xl transition-all duration-500
      ${isWinningCell ? 'animate-bounce text-yellow-300' : ''}
    `;

    if (cell === 'X') {
      const baseColor = (xColor || '').includes('blue') ? 'blue' : 
                       (xColor || '').includes('red') ? 'red' :
                       (xColor || '').includes('green') ? 'green' :
                       (xColor || '').includes('purple') ? 'purple' :
                       (xColor || '').includes('orange') ? 'orange' :
                       (xColor || '').includes('pink') ? 'pink' :
                       (xColor || '').includes('indigo') ? 'indigo' :
                       (xColor || '').includes('yellow') ? 'yellow' : 'blue';
      
      return (
        <div className="relative">
          {/* Glow effect */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className={`text-6xl md:text-7xl font-black text-${baseColor}-400 blur-sm opacity-50 ${isWinningCell ? 'animate-pulse' : ''}`}>
              ✕
            </div>
          </div>
          {/* Main X symbol */}
          <div className={`relative z-10 ${symbolClasses} text-${baseColor}-300 bg-gradient-to-br ${xColor} bg-clip-text text-transparent`}>
            ✕
          </div>
          {/* Sparkle effects */}
          <div className={`absolute top-2 right-2 w-2 h-2 bg-${baseColor}-300 rounded-full animate-ping opacity-75`} />
          <div className={`absolute bottom-2 left-2 w-1.5 h-1.5 bg-${baseColor}-400 rounded-full animate-pulse`} style={{ animationDelay: '0.5s' }} />
        </div>
      );
    } else {
      const baseColor = (oColor || '').includes('teal') ? 'teal' :
                       (oColor || '').includes('cyan') ? 'cyan' :
                       (oColor || '').includes('emerald') ? 'emerald' :
                       (oColor || '').includes('lime') ? 'lime' :
                       (oColor || '').includes('amber') ? 'amber' :
                       (oColor || '').includes('rose') ? 'rose' :
                       (oColor || '').includes('violet') ? 'violet' :
                       (oColor || '').includes('sky') ? 'sky' : 'teal';
      
      return (
        <div className="relative">
          {/* Glow effect */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className={`text-6xl md:text-7xl font-black text-${baseColor}-400 blur-sm opacity-50 ${isWinningCell ? 'animate-pulse' : ''}`}>
              ○
            </div>
          </div>
          {/* Main O symbol */}
          <div className={`relative z-10 ${symbolClasses} text-${baseColor}-300 bg-gradient-to-br ${oColor} bg-clip-text text-transparent`}>
            ○
          </div>
          {/* Sparkle effects */}
          <div className={`absolute top-1 right-3 w-1.5 h-1.5 bg-${baseColor}-300 rounded-full animate-ping opacity-75`} />
          <div className={`absolute bottom-1 left-3 w-2 h-2 bg-${baseColor}-400 rounded-full animate-pulse`} style={{ animationDelay: '0.3s' }} />
          <div className={`absolute top-3 left-1 w-1 h-1 bg-${baseColor}-200 rounded-full animate-pulse`} style={{ animationDelay: '0.8s' }} />
        </div>
      );
    }
  };

  return (
    <div className="relative">
      {/* Board container with enhanced styling */}
      <div className="relative p-6 bg-white/10 rounded-3xl border-2 border-white/30 shadow-2xl backdrop-blur-xl">
        {/* Decorative corners */}
        <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-white/50 rounded-tl-lg" />
        <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-white/50 rounded-tr-lg" />
        <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-white/50 rounded-bl-lg" />
        <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-white/50 rounded-br-lg" />
        
        {/* Game grid */}
        <div className="grid grid-cols-3 gap-4 w-80 h-80 mx-auto">
          {board.map((cell, index) => (
            <button
              key={index}
              className={`${getCellClasses(index, cell)} w-full h-full min-w-0 min-h-0`}
              onClick={() => handleCellClick(index)}
              disabled={disabled || !!cell}
              style={{ width: 'calc((320px - 32px) / 3)', height: 'calc((320px - 32px) / 3)' }}
            >
              {/* Cell background pattern */}
              <div className="absolute inset-0 opacity-20">
                <div className="w-full h-full bg-gradient-to-br from-white/10 to-transparent rounded-xl" />
              </div>
              
              {/* Hover effect overlay */}
              {!cell && !disabled && (
                <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              )}
              
              {/* Symbol */}
              {renderSymbol(cell, index)}
              
              {/* Empty cell hint */}
              {!cell && !disabled && (
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-30 transition-opacity duration-300">
                  <div className="w-8 h-8 border-2 border-dashed border-white/60 rounded-full" />
                </div>
              )}
            </button>
          ))}
        </div>
        
        {/* Winning line animation */}
        {winningLine && gameStatus === 'won' && (
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
            <div 
              className="absolute bg-gradient-to-r from-transparent via-yellow-400 to-transparent animate-pulse shadow-lg shadow-yellow-400/50" 
              style={{
                ...getWinningLineStyle(winningLine),
                transformOrigin: 'center'
              }} 
            />
          </div>
        )}
      </div>
      
      {/* Board glow effect */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-teal-500/20 rounded-3xl blur-xl animate-pulse" />
    </div>
  );
};

// Helper function to get winning line style
const getWinningLineStyle = (winningLine: number[]): React.CSSProperties => {
  const [a, b, c] = winningLine;
  
  // Horizontal lines
  if (a === 0 && b === 1 && c === 2) {
    return { width: '280px', height: '4px', top: '25%', left: '50%', transform: 'translateX(-50%)' };
  }
  if (a === 3 && b === 4 && c === 5) {
    return { width: '280px', height: '4px', top: '50%', left: '50%', transform: 'translateX(-50%)' };
  }
  if (a === 6 && b === 7 && c === 8) {
    return { width: '280px', height: '4px', top: '75%', left: '50%', transform: 'translateX(-50%)' };
  }
  // Vertical lines
  if (a === 0 && b === 3 && c === 6) {
    return { width: '4px', height: '280px', top: '50%', left: '25%', transform: 'translateY(-50%)' };
  }
  if (a === 1 && b === 4 && c === 7) {
    return { width: '4px', height: '280px', top: '50%', left: '50%', transform: 'translateY(-50%)' };
  }
  if (a === 2 && b === 5 && c === 8) {
    return { width: '4px', height: '280px', top: '50%', left: '75%', transform: 'translateY(-50%)' };
  }
  // Diagonal lines
  if (a === 0 && b === 4 && c === 8) {
    return { width: '396px', height: '4px', top: '50%', left: '50%', transform: 'translateX(-50%) rotate(45deg)' };
  }
  if (a === 2 && b === 4 && c === 6) {
    return { width: '396px', height: '4px', top: '50%', left: '50%', transform: 'translateX(-50%) rotate(-45deg)' };
  }
  
  return { width: '280px', height: '4px', top: '50%', left: '50%', transform: 'translateX(-50%)' };
};

export default GameBoard;