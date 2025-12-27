import React, { useState } from 'react';
import { Send, Sparkles, Moon } from 'lucide-react';
import { getAiResponse } from '../services/geminiService';

export const ConfessionBox: React.FC = () => {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    setResponse(null);
    
    // Call Gemini Service
    const aiReply = await getAiResponse(input);
    
    setResponse(aiReply);
    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto w-full animate-fade-in-up">
      <div className="ethereal-card rounded-[3rem] p-10 md:p-14 relative overflow-hidden border-white/5 shadow-2xl bg-white/[0.02] hover:border-brand-pink/20 transition-all duration-700">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-b from-brand-pink/5 to-transparent pointer-events-none"></div>
        <div className="absolute top-10 right-10 w-20 h-20 bg-brand-pink/5 rounded-full blur-[40px] animate-pulse-slow"></div>
        
        <div className="text-center mb-12 relative z-10">
          <div className="inline-flex p-5 rounded-full bg-white/5 mb-8 border border-white/5 shadow-sm animate-float">
            <Moon className="w-8 h-8 text-brand-pink/70" />
          </div>
          <h2 className="text-2xl md:text-3xl font-medium text-white mb-6">ミライちゃん相談室</h2>
          <p className="text-gray-400 text-sm font-light leading-loose tracking-wide">
            AIアドバイザー「ミライちゃん」に、<br />
            普段言えない悩みや、これからの目標を話してみませんか？<br/>
            ここは、あなただけの安全な場所です。
          </p>
        </div>

        <div className="space-y-10 relative z-10">
          {response && (
            <div className="bg-brand-pink/5 border border-brand-pink/10 p-8 rounded-[2rem] animate-fade-in-up relative">
               <div className="absolute -top-3 left-8 bg-brand-pink/10 text-brand-pink text-[10px] px-4 py-1.5 rounded-full backdrop-blur-md border border-brand-pink/20 tracking-widest font-bold uppercase animate-pulse">
                From Mirai
              </div>
              <p className="text-gray-200 font-light leading-loose text-lg">
                "{response}"
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="relative group">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="ここにあなたのメッセージを書いてね..."
              className="relative w-full bg-[#151318] border border-white/10 rounded-[2rem] p-8 text-gray-200 placeholder-gray-600 focus:outline-none focus:bg-[#1c191f] focus:border-brand-pink/30 min-h-[160px] resize-none transition-all shadow-inner font-light focus:shadow-[0_0_20px_rgba(253,164,175,0.05)]"
            />
            <div className="absolute bottom-5 right-5 z-20">
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className={`flex items-center gap-2 px-8 py-3 rounded-full font-medium text-sm transition-all tracking-wide transform ${
                  loading || !input.trim()
                    ? 'bg-white/5 text-gray-600 cursor-not-allowed'
                    : 'bg-white/10 text-white hover:bg-white/20 border border-white/10 hover:shadow-lg hover:shadow-brand-pink/5 hover:scale-105 active:scale-95'
                }`}
              >
                {loading ? (
                  <>
                    <Sparkles className="w-4 h-4 animate-spin text-brand-pink" />
                    <span className="text-xs">Typing...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3 h-3" />
                    送信
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};