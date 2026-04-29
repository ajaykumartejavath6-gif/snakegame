import React, { useEffect, useState } from 'react';
import SnakeBoard from './components/SnakeBoard';
import MusicPlayer from './components/MusicPlayer';
import { TerminalSquare } from 'lucide-react';

export default function App() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#000000] text-cyan-500 font-sans selection:bg-magenta-500 selection:text-black relative overflow-hidden flex flex-col">
      {/* Dynamic Background Noise */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.03]" 
        style={{
          backgroundImage: `repeating-radial-gradient(#00ffff 0 0.0001%,#ff00ff 0 0.0002%)`,
          backgroundSize: '100% 100%',
        }}
      ></div>

      {/* Header */}
      <header className="relative z-10 p-4 flex items-center justify-between border-b-2 border-magenta-500/80 bg-black">
        <div className="flex items-center gap-2">
           <TerminalSquare className="w-8 h-8 text-magenta-500" />
           <h1 className="text-3xl sm:text-5xl font-mono uppercase font-black text-cyan-400 glitch-text" data-text="GLITCH_GAME">
             GLITCH_GAME
           </h1>
        </div>
        
        <div className="hidden sm:flex items-center gap-2 font-mono">
            <span className="h-4 w-4 bg-magenta-500 animate-[bounce_1s_infinite]"></span>
            <span className="text-xs text-cyan-500 uppercase tracking-widest font-bold">SYSTEM.ALIVE()</span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 flex-grow flex flex-col xl:flex-row items-center justify-center gap-8 p-4 lg:p-8 w-full max-w-7xl mx-auto">
        
        {/* Left Column: Player info & Music (Desktop) */}
        <div className="w-full xl:w-1/3 flex flex-col items-center xl:items-start space-y-6 order-2 xl:order-1 mt-8 xl:mt-0">
          <div className="w-full">
            <h2 className="text-xs font-mono text-magenta-500 font-bold uppercase tracking-widest mb-2 flex items-center gap-2">
                [AUDIO.STREAM_INIT]
            </h2>
            <MusicPlayer />
          </div>
          
          <div className="hidden xl:block w-full text-cyan-600 font-mono text-sm border-2 border-magenta-900 bg-black p-4 uppercase leading-relaxed shadow-[4px_4px_0_#ff00ff]">
            <p className="text-cyan-400 mb-2 font-bold glitch-text" data-text="&gt; COMMENCING_DIAGNOSTIC">&gt; COMMENCING_DIAGNOSTIC</p>
            <p className="mb-1 text-magenta-400 font-bold">&gt; MEMORY_CELLS: CORRUPTED</p>
            <p className="mb-1">&gt; INJECTING_NEURAL_SNAKE_PROTOCOL</p>
            <p className="mb-2">&gt; OVERRIDING_USER_PREFERENCES</p>
            <p className="text-magenta-500 animate-[ping_1.5s_infinite] font-bold mt-4">_WAITING_FOR_INPUT...</p>
          </div>
        </div>

        {/* Center/Right Column: Game */}
        <div className="w-full xl:w-2/3 flex flex-col items-center justify-center order-1 xl:order-2">
           <SnakeBoard />
        </div>

      </main>
      
      {/* Scanlines Effect */}
      <div className="pointer-events-none absolute inset-0 z-50 bg-[linear-gradient(rgba(0,0,0,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] opacity-40"></div>
    </div>
  );
}
