import React from 'react';
import { Mic2, Headphones, Sparkles, AudioWaveform } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="relative w-full h-[55vh] flex items-center justify-center overflow-hidden">
      {/* Background with heavily blurred overlay - Warm Tone */}
      <div className="absolute inset-0 bg-[url('https://picsum.photos/1920/1080?grayscale&blur=2')] bg-cover bg-center opacity-20"></div>
      <div className="absolute inset-0 bg-brand-dark/90 backdrop-blur-sm"></div>
      {/* Gradient: Warm Charcoal to soft violet glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-transparent to-brand-dark"></div>
      
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 rounded-full bg-white/5 border border-white/5 flex items-center justify-center backdrop-blur-md animate-float shadow-[0_0_30px_rgba(253,164,175,0.05)]">
            <Mic2 className="w-8 h-8 text-brand-pink/90" />
          </div>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-light text-white mb-6 tracking-wide drop-shadow-xl">
          <span className="font-display font-medium text-gray-100">ERO LABO</span>
        </h1>
        
        <div className="flex items-center justify-center gap-4 text-brand-pink/50 mb-10">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-brand-pink/30"></div>
          <span className="text-xs font-bold tracking-[0.3em] uppercase text-gray-400">Pop & Deep Night Talk</span>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-brand-pink/30"></div>
        </div>
        
        <p className="text-lg md:text-xl text-gray-400 font-light mb-12 max-w-xl mx-auto leading-relaxed">
          「エロ」を届けるプロフェッショナルたちの、<br />
          ここだけの本音トークバラエティ。
        </p>
        
        <div className="flex flex-wrap gap-6 justify-center">
          <button className="flex items-center gap-3 bg-white/5 hover:bg-white/10 text-white px-8 py-3 rounded-full font-medium transition-all backdrop-blur-md border border-white/10 hover:border-brand-pink/20">
            <Headphones className="w-4 h-4" />
            最新回を聴く
          </button>
          <button className="flex items-center gap-3 text-gray-500 hover:text-white px-8 py-3 rounded-full font-light transition-all">
            購読する
          </button>
        </div>
      </div>
    </div>
  );
};