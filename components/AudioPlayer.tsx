import React, { useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, X } from 'lucide-react';
import { Episode } from '../types';

interface AudioPlayerProps {
  episode: Episode;
  isPlaying: boolean;
  onPlayPause: () => void;
  onClose: () => void;
  onNext?: () => void;
  onPrev?: () => void;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ 
  episode, 
  isPlaying, 
  onPlayPause,
  onClose,
  onNext,
  onPrev
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log("Autoplay blocked usually", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, episode]);

  return (
    <div className="fixed bottom-6 left-0 right-0 z-50 px-4 animate-slide-up">
      <audio 
        ref={audioRef} 
        src={episode.audioUrl} 
        onEnded={() => onPlayPause()} 
      />
      
      {/* Player Card - More opaque for visibility/trust */}
      <div className="max-w-5xl mx-auto bg-brand-dark/95 backdrop-blur-xl border border-white/10 rounded-full p-3 pl-4 pr-6 flex items-center justify-between gap-4 shadow-2xl">
        
        {/* Track Info */}
        <div className="flex items-center gap-4 w-1/3 overflow-hidden">
          <div className={`w-10 h-10 rounded-full overflow-hidden shrink-0 border border-white/10 ${isPlaying ? 'animate-[spin_4s_linear_infinite]' : ''}`}>
             <img 
               src={episode.coverImage} 
               alt="Cover" 
               className="w-full h-full object-cover"
             />
          </div>
          <div className="min-w-0 flex flex-col justify-center">
            <h4 className="text-gray-100 font-medium truncate text-sm">{episode.title}</h4>
            <p className="text-brand-pink/70 text-[10px] truncate tracking-wider uppercase">Now Playing</p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col items-center w-1/3">
          <div className="flex items-center gap-6">
            <button onClick={onPrev} className="text-gray-500 hover:text-white transition-colors">
              <SkipBack className="w-4 h-4" />
            </button>
            <button 
              onClick={onPlayPause}
              className="w-10 h-10 flex items-center justify-center bg-white/10 text-white rounded-full hover:bg-white/20 transition-all border border-white/10 hover:shadow-lg"
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
            </button>
            <button onClick={onNext} className="text-gray-500 hover:text-white transition-colors">
              <SkipForward className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Volume & Close */}
        <div className="flex items-center justify-end gap-4 w-1/3">
           <div className="hidden sm:flex items-center gap-2 w-24 group">
             <Volume2 className="w-4 h-4 text-gray-600 group-hover:text-gray-400 transition-colors" />
             <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
               <div className="w-2/3 h-full bg-gray-600 rounded-full"></div>
             </div>
           </div>
           <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full text-gray-500 hover:text-white transition-colors">
             <X className="w-4 h-4" />
           </button>
        </div>
      </div>
    </div>
  );
};