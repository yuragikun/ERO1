import React from 'react';
import { Play, Pause, Calendar, Clock, Disc } from 'lucide-react';
import { Episode } from '../types';

interface EpisodeListProps {
  episodes: Episode[];
  currentEpisodeId: string | undefined;
  isPlaying: boolean;
  onPlay: (episode: Episode) => void;
  onPause: () => void;
}

export const EpisodeList: React.FC<EpisodeListProps> = ({ 
  episodes, 
  currentEpisodeId, 
  isPlaying, 
  onPlay, 
  onPause 
}) => {
  return (
    <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-2">
      {episodes.map((episode) => {
        const isCurrent = currentEpisodeId === episode.id;
        const active = isCurrent && isPlaying;

        return (
          <div 
            key={episode.id} 
            className={`group relative overflow-hidden rounded-[2rem] transition-all duration-700 ${
              isCurrent 
                ? 'ethereal-card shadow-xl border-brand-pink/20 bg-white/[0.03]' 
                : 'ethereal-card border-white/5 hover:border-white/10 hover:bg-white/[0.02]'
            }`}
          >
            <div className="flex flex-col sm:flex-row h-full">
              {/* Image Section - Blurred disc style */}
              <div className="sm:w-48 relative shrink-0 overflow-hidden flex items-center justify-center bg-black/20 p-6 sm:p-0 border-r border-white/5">
                <div className={`relative w-32 h-32 rounded-full overflow-hidden shadow-2xl transition-transform duration-[3s] ${active ? 'animate-[spin_8s_linear_infinite]' : ''}`}>
                    <img 
                      src={episode.coverImage} 
                      alt={episode.title} 
                      className="w-full h-full object-cover opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-transparent"></div>
                    {/* Center hole for disc look */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-[#1c191f] rounded-full border border-white/10"></div>
                </div>
                
                {/* Play Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <button 
                    onClick={() => active ? onPause() : onPlay(episode)}
                    className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full text-white flex items-center justify-center border border-white/20 hover:scale-110 transition-transform shadow-lg"
                  >
                    {active ? <Pause fill="currentColor" className="w-5 h-5" /> : <Play fill="currentColor" className="w-5 h-5 ml-1" />}
                  </button>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-8 flex flex-col justify-center flex-grow">
                <div>
                  <div className="flex items-center gap-4 text-xs font-medium text-gray-500 mb-3 tracking-wider uppercase">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {episode.date}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {episode.duration}</span>
                  </div>
                  <h3 className={`text-xl font-medium mb-3 leading-snug ${isCurrent ? 'text-brand-pink' : 'text-white'}`}>
                    {episode.title}
                  </h3>
                  <p className="text-sm text-gray-400 font-light line-clamp-2 leading-relaxed mb-6">
                    {episode.description}
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {episode.tags.map(tag => (
                    <span key={tag} className="text-[10px] px-3 py-1 rounded-full bg-white/5 text-gray-400 border border-white/5 tracking-wider">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};