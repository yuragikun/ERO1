import React, { useState, useEffect } from 'react';
import { ConfessionBox } from './components/ConfessionBox';
import { AudioPlayer } from './components/AudioPlayer';
import { RecruitmentLP } from './components/RecruitmentLP';
import { Episode, Tab } from './types';
import { Mic2, Menu, X, UserPlus, Sparkles, Headphones } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.RECRUITMENT);
  const [currentEpisode, setCurrentEpisode] = useState<Episode | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handlePlay = (episode: Episode) => {
    if (currentEpisode?.id === episode.id) {
      setIsPlaying(true);
    } else {
      setCurrentEpisode(episode);
      setIsPlaying(true);
    }
  };

  const handlePause = () => {
    setIsPlaying(false);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const navLinkClass = (tab: Tab) => 
    `text-sm font-medium tracking-widest transition-all duration-500 relative px-4 py-2 rounded-full overflow-hidden group ${
      activeTab === tab 
        ? 'text-white bg-white/5 shadow-sm border border-white/5' 
        : 'text-gray-400 hover:text-white hover:bg-white/5'
    }`;

  return (
    <div className="min-h-screen bg-brand-dark text-gray-100 font-sans selection:bg-brand-pink/30 selection:text-white pb-24 relative overflow-hidden">
      
      {/* Background Ambient Glows - Animated Blobs */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
         <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-brand-purple/10 rounded-full blur-[100px] animate-blob mix-blend-screen"></div>
         <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-brand-pink/10 rounded-full blur-[100px] animate-blob animation-delay-2000 mix-blend-screen"></div>
         <div className="absolute top-[30%] left-[40%] w-[40vw] h-[40vw] bg-brand-gold/5 rounded-full blur-[120px] animate-blob animation-delay-4000 mix-blend-screen"></div>
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-40 transition-all duration-700 ${scrolled ? 'pt-2' : 'pt-6'}`}>
        <div className={`max-w-6xl mx-auto px-6 transition-all duration-700 ${
            scrolled 
              ? 'ethereal-nav rounded-full mx-4 sm:mx-auto py-3 shadow-lg' 
              : 'bg-transparent py-4'
          }`}>
          <div className="flex items-center justify-between">
            {/* Logo Area */}
            <div className="flex items-center gap-3 cursor-pointer group pl-2" onClick={() => setActiveTab(Tab.RECRUITMENT)}>
               <div className="relative">
                 <div className="relative z-10 p-1 group-hover:animate-bounce">
                   <Mic2 className="w-5 h-5 text-gray-300 group-hover:text-brand-pink transition-colors duration-300" />
                 </div>
                 <div className="absolute inset-0 bg-brand-pink/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
               </div>
               <div className="flex flex-col">
                 <span className="font-display font-medium text-lg tracking-[0.1em] leading-none text-gray-200 group-hover:text-white transition-colors">ERO LABO</span>
               </div>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-4">
              <button onClick={() => setActiveTab(Tab.RECRUITMENT)} className={navLinkClass(Tab.RECRUITMENT)}>
                <span className="relative z-10">CASTING</span>
                {activeTab === Tab.RECRUITMENT && <span className="absolute inset-0 bg-white/5 animate-pulse"></span>}
              </button>
              <button onClick={() => setActiveTab(Tab.EPISODES)} className={navLinkClass(Tab.EPISODES)}>
                <span className="relative z-10">SAMPLE</span>
              </button>
              <button onClick={() => setActiveTab(Tab.CONFESSION)} className={navLinkClass(Tab.CONFESSION)}>
                <span className="relative z-10">AI ADVISOR</span>
              </button>
            </div>

            {/* CTA & Mobile Menu */}
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setActiveTab(Tab.RECRUITMENT)}
                className="hidden md:flex group relative overflow-hidden bg-brand-pink/10 hover:bg-brand-pink/20 text-brand-pink px-6 py-2 rounded-full text-xs font-bold tracking-widest border border-brand-pink/20 transition-all hover:scale-105 active:scale-95 duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:animate-shimmer"></div>
                <span className="flex items-center gap-2 relative z-10">
                  <UserPlus className="w-3 h-3" />
                  ENTRY
                </span>
              </button>

              <div className="md:hidden">
                <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-gray-300 hover:text-white transition-colors">
                  {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full p-4 mt-2 animate-fade-in-up">
             <div className="ethereal-nav bg-brand-dark border border-white/5 rounded-3xl p-6 shadow-2xl space-y-4">
              <button onClick={() => { setActiveTab(Tab.RECRUITMENT); setIsMobileMenuOpen(false); }} className="block w-full text-left px-4 py-3 rounded-2xl bg-white/5 text-sm font-medium text-white mb-2 border border-white/5">
                <span className="text-brand-pink mr-3">●</span> CASTING
              </button>
              <button onClick={() => { setActiveTab(Tab.EPISODES); setIsMobileMenuOpen(false); }} className="block w-full text-left px-4 py-3 rounded-2xl hover:bg-white/5 text-sm font-medium text-gray-300 hover:text-white transition-colors">
                SAMPLE EPISODES
              </button>
              <button onClick={() => { setActiveTab(Tab.CONFESSION); setIsMobileMenuOpen(false); }} className="block w-full text-left px-4 py-3 rounded-2xl hover:bg-white/5 text-sm font-medium text-gray-300 hover:text-white transition-colors">
                AI ADVISOR
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content Area */}
      <main className="relative z-10">
        
        {activeTab === Tab.RECRUITMENT && (
          <div className="animate-fade-in">
            <RecruitmentLP />
          </div>
        )}

        {activeTab === Tab.EPISODES && (
          <div className="animate-fade-in min-h-[90vh] flex flex-col items-center justify-center px-6 relative pt-32">
             <div className="ethereal-card p-12 md:p-20 rounded-[3rem] text-center max-w-2xl w-full border-white/5 shadow-2xl relative overflow-hidden bg-white/[0.02] group hover:border-brand-pink/20 transition-all duration-500 hover:shadow-brand-pink/5">
                {/* Decoration */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-pink/30 to-transparent"></div>
                <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-brand-gold/5 rounded-full blur-[60px] pointer-events-none animate-pulse-slow"></div>

                <div className="inline-flex p-6 rounded-full bg-white/5 mb-8 border border-white/5 shadow-sm animate-float">
                   <Headphones className="w-10 h-10 text-brand-pink/70 drop-shadow-[0_0_15px_rgba(253,164,175,0.3)]" />
                </div>
                
                <h2 className="text-3xl md:text-5xl font-display font-medium text-white mb-6 tracking-wider animate-fade-in-up">
                  Coming Soon
                </h2>
                
                <div className="h-px w-24 bg-gradient-to-r from-transparent via-white/10 to-transparent mx-auto mb-10"></div>

                <p className="text-gray-400 text-base md:text-lg font-light leading-loose animate-fade-in-up" style={{animationDelay: '200ms'}}>
                  現在、素敵なゲストをお招きして<br/>
                  極上のエピソードを準備中です。<br/>
                  <span className="block mt-4 text-sm text-gray-500">公開まで今しばらくお待ちください。</span>
                </p>

                <div className="mt-12 animate-fade-in-up" style={{animationDelay: '400ms'}}>
                    <button 
                      onClick={() => setActiveTab(Tab.RECRUITMENT)}
                      className="text-sm text-brand-pink hover:text-white transition-colors tracking-widest border-b border-brand-pink/30 hover:border-white pb-1 hover:scale-105 duration-300 inline-block"
                    >
                      出演にご興味のある方はこちら
                    </button>
                </div>
             </div>
          </div>
        )}

        {activeTab === Tab.CONFESSION && (
          <div className="animate-fade-in min-h-[90vh] flex flex-col items-center justify-center px-6 py-32 relative">
             <ConfessionBox />
          </div>
        )}
      </main>

      {/* Global Footer Player */}
      <div className={`transition-all duration-700 ease-[cubic-bezier(0.22, 1, 0.36, 1)] transform ${currentEpisode ? 'translate-y-0 opacity-100' : 'translate-y-32 opacity-0'}`}>
        {currentEpisode && (
          <AudioPlayer 
            episode={currentEpisode}
            isPlaying={isPlaying}
            onPlayPause={togglePlayPause}
            onClose={() => {
              handlePause();
              setCurrentEpisode(null);
            }}
            onNext={() => console.log("Next")}
            onPrev={() => console.log("Prev")}
          />
        )}
      </div>
    </div>
  );
};

export default App;