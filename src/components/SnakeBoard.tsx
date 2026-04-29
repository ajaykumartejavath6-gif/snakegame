import React, { useState, useEffect } from 'react';
import { useSnake } from '../hooks/useSnake';
import { Terminal, Play, Square, RotateCcw } from 'lucide-react';

export default function SnakeBoard() {
  const {
    snake,
    food,
    score,
    highScore,
    isGameOver,
    isPaused,
    gridSize,
    startGame,
    pauseGame,
  } = useSnake();

  const [scoreBump, setScoreBump] = useState(false);

  useEffect(() => {
    if (score > 0) {
      setScoreBump(true);
      const timer = setTimeout(() => setScoreBump(false), 150);
      return () => clearTimeout(timer);
    }
  }, [score]);

  return (
    <div className="flex flex-col items-center select-none w-full max-w-2xl mx-auto space-y-4">
      {/* HUD Wrapper */}
      <div className="flex justify-between items-center w-full mb-2 font-mono text-xl uppercase tracking-widest bg-[#200020] p-2 border-2 border-magenta-500 shadow-[2px_2px_0_#00ffff]">
        <div className="flex flex-col items-start px-2">
          <span className="text-[10px] text-magenta-300">SCORE.EXE</span>
          <span 
            className={`text-4xl font-bold text-cyan-400 glitch-text transition-all duration-150 ${scoreBump ? 'scale-125 -translate-y-1 brightness-150' : ''}`} 
            data-text={score.toString().padStart(4, '0')}
          >
            {score.toString().padStart(4, '0')}
          </span>
        </div>
        
        <div className="flex items-center gap-6">
            <button 
              onClick={startGame}
              className="group p-2 border-2 border-cyan-500 bg-black text-cyan-400 hover:bg-magenta-500 hover:text-black hover:border-magenta-500 transition-none shadow-[2px_2px_0_#ff00ff] active:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
              title="REBOOT"
            >
              <RotateCcw className="w-6 h-6" />
            </button>
            <button 
              onClick={pauseGame}
              disabled={isGameOver}
              className="group p-2 disabled:opacity-50 border-2 border-cyan-500 bg-black text-cyan-400 hover:bg-magenta-500 hover:text-black hover:border-magenta-500 transition-none shadow-[2px_2px_0_#ff00ff] active:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
              title="HALT/RESUME"
            >
              {isPaused ? <Play className="w-6 h-6 fill-current" /> : <Square className="w-6 h-6 fill-current" />}
            </button>
        </div>

        <div className="flex flex-col items-end px-2">
          <span className="text-[10px] text-cyan-300 flex items-center gap-1">
            MAX_OVERRIDE
          </span>
          <span className="text-4xl font-bold text-magenta-400 glitch-text" data-text={highScore.toString().padStart(4, '0')}>
            {highScore.toString().padStart(4, '0')}
          </span>
        </div>
      </div>

      {/* Game Board */}
      <div className="relative w-full aspect-square border-4 border-cyan-500 bg-black shadow-[4px_4px_0_#ff00ff] max-h-[500px]">
        <div 
          className="grid w-full h-full"
          style={{
            gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
          }}
        >
          {Array.from({ length: gridSize * gridSize }).map((_, i) => {
            const x = i % gridSize;
            const y = Math.floor(i / gridSize);
            
            const isSnakeHead = snake[0].x === x && snake[0].y === y;
            const isSnakeBody = snake.some((segment, idx) => idx !== 0 && segment.x === x && segment.y === y);
            const isFood = food.x === x && food.y === y;

            return (
              <div
                key={i}
                className={`
                  w-full h-full border-[0.5px] border-zinc-900/40
                  ${
                    isSnakeHead
                      ? 'bg-cyan-400'
                      : isSnakeBody
                      ? 'bg-cyan-600'
                      : isFood
                      ? 'bg-magenta-500 animate-[ping_0.5s_infinite]'
                      : 'bg-transparent'
                  }
                `}
              />
            );
          })}
        </div>

        {/* Overlays */}
        {isGameOver && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/90 border-4 border-magenta-500 m-2">
            <h2 className="text-4xl md:text-5xl font-mono text-magenta-500 mb-2 uppercase tracking-tighter glitch-text font-bold" data-text="FATAL_ERROR">
              FATAL_ERROR
            </h2>
            <p className="text-cyan-400 font-mono mb-8 text-sm uppercase">&gt; SECTOR_CORRUPTED</p>
            
            <button
              onClick={startGame}
              className="px-6 py-2 bg-black text-cyan-400 border-2 border-cyan-500 hover:bg-magenta-500 hover:text-black hover:border-magenta-500 focus:outline-none transition-none shadow-[4px_4px_0_#ff00ff] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] font-mono font-bold uppercase text-xl"
            >
              [ REBOOT ]
            </button>
          </div>
        )}
        
        {isPaused && !isGameOver && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-cyan-900/30 backdrop-blur-sm">
            <div className="bg-black border-2 border-magenta-500 p-4 shadow-[4px_4px_0_#00ffff]">
              <h2 className="text-4xl font-mono text-magenta-500 uppercase glitch-text font-bold" data-text="PROCESS_HALTED">
                PROCESS_HALTED
              </h2>
            </div>
          </div>
        )}
      </div>
      
      <div className="text-cyan-600 font-mono text-[10px] text-center flex flex-col gap-1 items-center bg-black border border-cyan-900 p-2 w-full shadow-[2px_2px_0_#00ffff]">
         <p>&gt; INPUT.REQ: [W,A,S,D] OR [ARROWS] TO NAVIGATE</p>
         <p className="text-magenta-600 opacity-80">&gt; INPUT.REQ: [SPACE] TO SUSPEND THREAD</p>
      </div>
    </div>
  );
}
