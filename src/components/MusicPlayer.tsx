import React, { useState, useRef, useEffect } from 'react';
import { Play, Square, SkipForward, SkipBack, Volume2, VolumeX, TerminalSquare } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: 'CORRUPT_SECTOR_01',
    artist: 'SYS.ADMIN',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    duration: '6:12'
  },
  {
    id: 2,
    title: 'VOID_PROTOCOL.EXE',
    artist: 'NULL_POINTER',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
    duration: '8:41'
  },
  {
    id: 3,
    title: 'MEM_LEAK_SYNTH',
    artist: 'OVERFLOW',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3',
    duration: '7:46'
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [bars, setBars] = useState<number[]>(Array(20).fill(10));
  
  const [isSeeking, setIsSeeking] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    let animationFrameId: number;
    let lastUpdate = 0;

    const updateBars = (timestamp: number) => {
      // Update visualizer every 80ms for a choppy, retro look
      if (timestamp - lastUpdate > 80) { 
        setBars((prevBars) => prevBars.map(() => 
          isPlaying ? 15 + Math.random() * 85 : 10
        ));
        lastUpdate = timestamp;
      }
      animationFrameId = requestAnimationFrame(updateBars);
    };

    if (isPlaying) {
        animationFrameId = requestAnimationFrame(updateBars);
    } else {
        setBars(Array(20).fill(10));
    }

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [isPlaying]);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => {
            console.error("Autoplay prevented:", e);
            setIsPlaying(false);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current && !isSeeking) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleSeekChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setProgress(parseFloat(e.target.value));
  };

  const handleSeekMouseUp = () => {
    setIsSeeking(false);
    if (audioRef.current && audioRef.current.duration) {
      audioRef.current.currentTime = (progress / 100) * audioRef.current.duration;
    }
  };

  const handleSeekMouseDown = () => {
    setIsSeeking(true);
  };

  const handleTrackEnd = () => {
    handleNext();
  };

  return (
    <div className="w-full max-w-sm mx-auto bg-[#050505] border-2 border-magenta-500 p-4 shadow-[4px_4px_0_#00ffff]">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />

      <div className="relative z-10 flex flex-col gap-4 font-mono">
        {/* Track Info */}
        <div className="flex items-center gap-4 border-b-2 border-cyan-900 pb-4">
          <div className="w-12 h-12 bg-black flex items-center justify-center border-2 border-cyan-500 shrink-0 shadow-[2px_2px_0_#ff00ff]">
            <TerminalSquare className={`w-6 h-6 text-magenta-500 ${isPlaying ? 'animate-[bounce_0.5s_infinite]' : ''}`} />
          </div>
          <div className="flex flex-col min-w-0 overflow-hidden text-left flex-grow">
            <h3 className="text-cyan-400 font-bold text-sm truncate uppercase tracking-tight glitch-text" data-text={currentTrack.title}>
              {currentTrack.title}
            </h3>
            <p className="text-magenta-500 text-[10px] truncate uppercase">
              AUTHOR: {currentTrack.artist}
            </p>
          </div>
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="p-1 border border-cyan-800 text-cyan-500 hover:bg-magenta-500 hover:text-black transition-none active:translate-y-1"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>

        {/* Dynamic Visualizer */}
        <div className="flex items-end gap-[2px] h-12 w-full px-1 border-b-2 border-cyan-900 pb-2">
          {bars.map((height, i) => {
            const isMagenta = i % 4 === 0;
            return (
              <div
                key={i}
                className={`flex-1 transition-all duration-75 ease-linear ${isMagenta ? 'bg-magenta-500' : 'bg-cyan-500'}`}
                style={{
                  height: `${height}%`,
                  boxShadow: isMagenta ? '0 0 5px #ff00ff' : '0 0 5px #00ffff',
                  opacity: isPlaying ? 0.8 + Math.random() * 0.2 : 0.3
                }}
              ></div>
            );
          })}
        </div>

        {/* Interactive Progress Slider */}
        <div className="w-full h-4 bg-black border-2 border-cyan-800 relative group cursor-pointer flex items-center">
          <div
            className="absolute left-0 top-0 h-full bg-magenta-500 pointer-events-none transition-all duration-75 group-hover:brightness-125"
            style={{ width: `${progress}%` }}
          ></div>
          <input
            type="range"
            min="0"
            max="100"
            step="0.1"
            value={progress || 0}
            onChange={handleSeekChange}
            onMouseDown={handleSeekMouseDown}
            onMouseUp={handleSeekMouseUp}
            onTouchStart={handleSeekMouseDown}
            onTouchEnd={handleSeekMouseUp}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between mt-2">
           <span className="text-cyan-600 text-[10px]">
             {audioRef.current ? Math.floor(audioRef.current.currentTime) + 's' : '0s'}
           </span>
            
          <div className="flex items-center gap-4">
            <button
              onClick={handlePrev}
              className="p-2 border-2 border-cyan-500 bg-black text-cyan-400 hover:bg-magenta-500 hover:text-black hover:border-magenta-500 transition-none shadow-[2px_2px_0_#ff00ff] active:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
            >
              <SkipBack className="w-4 h-4 fill-current" />
            </button>
            <button
              onClick={handlePlayPause}
              className="p-2 border-2 border-cyan-500 bg-black text-cyan-400 hover:bg-magenta-500 hover:text-black hover:border-magenta-500 transition-none shadow-[2px_2px_0_#ff00ff] active:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
            >
              {isPlaying ? (
                <Square className="w-5 h-5 fill-current" />
              ) : (
                <Play className="w-5 h-5 fill-current ml-0.5" />
              )}
            </button>
            <button
              onClick={handleNext}
              className="p-2 border-2 border-cyan-500 bg-black text-cyan-400 hover:bg-magenta-500 hover:text-black hover:border-magenta-500 transition-none shadow-[2px_2px_0_#ff00ff] active:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
            >
              <SkipForward className="w-4 h-4 fill-current" />
            </button>
          </div>
          
           <span className="text-cyan-600 text-[10px]">
             {currentTrack.duration}
           </span>
        </div>
      </div>
    </div>
  );
}
