import React, { useRef, useEffect, useState } from 'react';
import { Mic2, Users, Megaphone, Coffee, CheckCircle2, MessageCircle, HelpCircle, ArrowRight, ExternalLink, Sparkles, HeartHandshake, Lightbulb, Twitter } from 'lucide-react';

// ここにあなたのX（Twitter）アカウントのURLを設定してください
const TWITTER_PROFILE_URL = "https://x.com/podcast_yoru"; 

// Reusable Reveal Component for scroll animations
const Reveal: React.FC<{ children: React.ReactNode; className?: string; delay?: number; direction?: 'up' | 'left' | 'right' }> = ({ children, className = "", delay = 0, direction = 'up' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const getTransform = () => {
    if (direction === 'up') return 'translate-y-10';
    if (direction === 'left') return '-translate-x-10';
    if (direction === 'right') return 'translate-x-10';
    return '';
  };

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out transform ${isVisible ? 'opacity-100 translate-y-0 translate-x-0' : `opacity-0 ${getTransform()}`} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export const RecruitmentLP: React.FC = () => {
  return (
    <div className="w-full text-gray-100 font-sans">
      {/* 1. Header / First View */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Safe, Warm Background */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay grayscale"></div>
        {/* Gradient: Warm Charcoal to very deep muted purple */}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-[#232026] to-brand-dark"></div>
        
        {/* Ambient Lights - Animated with float */}
        <div className="absolute top-1/4 left-1/3 -translate-x-1/2 w-[600px] h-[600px] bg-brand-pink/5 rounded-full blur-[100px] animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-brand-gold/5 rounded-full blur-[100px] animate-float-delayed"></div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <div className="inline-flex items-center justify-center gap-3 mb-10 animate-fade-in-up bg-white/5 px-6 py-2 rounded-full border border-white/5 backdrop-blur-md shadow-[0_0_20px_rgba(255,255,255,0.05)] hover:shadow-[0_0_25px_rgba(253,164,175,0.2)] transition-shadow duration-500">
            <Sparkles className="w-4 h-4 text-brand-gold animate-pulse" />
            <span className="text-xs tracking-[0.2em] uppercase text-gray-200 font-medium">Official Casting</span>
          </div>

          <h1 className="text-3xl md:text-5xl lg:text-6xl font-medium text-white mb-10 leading-[1.4] tracking-wide animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            その『声』と『個性』で、<br />
            <span className="text-brand-pink relative inline-block">
              新しいファン
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-pink/50 animate-pulse"></span>
            </span>と繋がりませんか。
          </h1>
          
          <p className="text-base md:text-lg text-gray-300 font-light mb-16 tracking-widest max-w-2xl mx-auto leading-relaxed animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            プロフェッショナルなあなたのための、<br/>
            安心で上質なPRプラットフォーム「ERO LABO」
          </p>
          
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center animate-fade-in-up" style={{animationDelay: '0.6s'}}>
            {/* X (Twitter) Button - Linked to Profile */}
            <a 
              href={TWITTER_PROFILE_URL}
              target="_blank" 
              rel="noopener noreferrer"
              className="relative group w-full md:w-auto overflow-hidden rounded-full"
            >
              <div className="relative bg-black hover:bg-gray-900 border border-white/20 text-white px-10 py-4 font-medium text-base tracking-widest transition-all flex items-center justify-center gap-3 shadow-lg shadow-black/50 hover:shadow-white/10 transform hover:-translate-y-1 hover:scale-105 active:scale-95 duration-300">
                 {/* Shimmer effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:animate-shimmer"></div>
                <Twitter className="w-5 h-5 fill-current relative z-10" />
                <span className="relative z-10">X(Twitter)で相談</span>
              </div>
            </a>
            
            <button className="text-gray-300 hover:text-white px-8 py-4 font-light text-sm tracking-widest transition-all flex items-center gap-2 group w-full md:w-auto justify-center hover:bg-white/5 rounded-full">
              詳細な募集要項
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform opacity-70" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. Introduction / Concept - Reveal Animations */}
      <section className="py-32 px-6 relative">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <Reveal>
            <h2 className="text-2xl md:text-3xl font-medium text-white mb-12 leading-relaxed">
              映像だけでは伝わりきらない、<br />
              あなたの<span className="border-b border-brand-pink/40 pb-1 mx-1">お人柄</span>を届けます。
            </h2>
          </Reveal>
          
          <div className="space-y-10 text-base md:text-lg font-light text-gray-300 leading-loose text-justify md:text-center">
            <Reveal delay={200}>
              <p>
                SNSや作品の発信だけでは、あなたの考え方や、<br className="hidden md:block" />
                普段の可愛らしい一面を100%伝えるのは難しいものです。
              </p>
            </Reveal>
            <Reveal delay={400}>
              <div className="bg-white/5 border border-white/5 p-10 rounded-[2rem] shadow-xl hover:shadow-2xl hover:bg-white/[0.07] transition-all duration-500 transform hover:-translate-y-1 group">
                <p className="mb-8 text-gray-200">
                  当チャンネルは、プロフェッショナルなゲスト様の
                </p>
                <div className="flex flex-wrap justify-center gap-3 mb-8">
                  {[
                    { t: 'お仕事へのこだわり', c: 'border-brand-pink/30 text-brand-pink' },
                    { t: '恋愛観・結婚観', c: 'border-brand-purple/30 text-brand-purple' },
                    { t: 'プライベートな趣味', c: 'border-brand-gold/30 text-brand-gold' }
                  ].map((tag, i) => (
                    <span key={tag.t} className={`px-5 py-2 rounded-full bg-white/5 border ${tag.c} text-sm tracking-wider font-medium transition-transform duration-300 hover:scale-105 inline-block`}>
                      {tag.t}
                    </span>
                  ))}
                </div>
                <p className="text-gray-300 text-base">
                  などを丁寧に掘り下げ、<br className="hidden md:block" />
                  リスナーに「人として好きになってもらう」ことを<br className="hidden md:block" />大切にしている音声メディアです。
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2.5 Vision / Our Mission */}
      <section className="py-32 px-6 relative overflow-hidden bg-brand-base/30">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-20">
             <Reveal>
               <span className="text-brand-pink/70 tracking-[0.2em] uppercase mb-4 block text-xs font-bold">Our Vision</span>
               <h2 className="text-3xl md:text-4xl font-medium text-white leading-tight">
                 「性」をもっとオープンに、<br/>
                 ポジティブに語れる未来へ。
               </h2>
             </Reveal>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            <Reveal direction="left" delay={100} className="h-full">
              <div className="ethereal-card p-10 rounded-3xl hover:bg-white/5 transition-all duration-500 border-l-4 border-l-brand-pink/50 h-full hover:shadow-[0_0_30px_rgba(253,164,175,0.1)] group">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-brand-pink/10 flex items-center justify-center text-brand-pink group-hover:scale-110 transition-transform duration-500">
                    <HeartHandshake className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-medium text-white tracking-wide">
                    勇気と希望を届ける
                  </h3>
                </div>
                <p className="text-gray-400 leading-relaxed font-light text-sm md:text-base">
                  コンプレックスを抱えている方々へ、皆様の実体験やアドバイスは「リアルな教科書」となります。「一人じゃない」「そのままでいい」という肯定感を届けたいと考えています。
                </p>
              </div>
            </Reveal>
            
            <Reveal direction="right" delay={300} className="h-full">
              <div className="ethereal-card p-10 rounded-3xl hover:bg-white/5 transition-all duration-500 border-l-4 border-l-brand-gold/50 h-full hover:shadow-[0_0_30px_rgba(253,230,138,0.1)] group">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold group-hover:scale-110 transition-transform duration-500">
                    <Lightbulb className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-medium text-white tracking-wide">
                    新しい性教育のカタチ
                  </h3>
                </div>
                <p className="text-gray-400 leading-relaxed font-light text-sm md:text-base">
                  「エロ」は消費されるだけのものではありません。プロフェッショナルな視点からの発信は、間違った知識や偏見を解き、より健全で豊かな人間関係を築くためのヒントになると信じています。
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Merits - Staggered Appearance */}
      <section className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-4xl font-medium text-white tracking-wide mb-4">出演の3つのメリット</h2>
              <div className="h-1 w-20 bg-gradient-to-r from-brand-pink/20 via-brand-pink/50 to-brand-pink/20 mx-auto rounded-full"></div>
            </div>
          </Reveal>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: <Users className="w-6 h-6" />, 
                title: "新規ファン層への\n自然なアプローチ", 
                desc: "Podcastリスナーは情報感度が高く、応援する熱量が高い傾向にあります。写真だけでは伝わらない魅力を、声を通じて届けます。",
                bg: "bg-brand-pink/5",
                accent: "text-brand-pink"
              },
              { 
                icon: <Megaphone className="w-6 h-6" />, 
                title: "作品・イベントの\n告知が自由に可能", 
                desc: "最新作のPR、イベント告知、ファンクラブ等の宣伝時間をしっかり設けます。概要欄にもリンクを掲載し、集客をサポートします。",
                bg: "bg-brand-purple/5",
                accent: "text-brand-purple"
              },
              { 
                icon: <Coffee className="w-6 h-6" />, 
                title: "リラックスした環境で\n負担の少ない収録", 
                desc: "動画収録とは異なり、メイクや衣装の心配が少ない音声のみの収録です。事前の打ち合わせでNGトークもしっかり確認し、守ります。",
                bg: "bg-brand-gold/5",
                accent: "text-brand-gold"
              }
            ].map((item, i) => (
              <Reveal key={i} delay={i * 200}>
                <div className="ethereal-card p-8 rounded-3xl flex flex-col items-center text-center transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl h-full group">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${item.bg} ${item.accent} transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110`}>
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-4 whitespace-pre-line leading-relaxed">{item.title}</h3>
                  <p className="text-gray-400 leading-loose font-light text-sm">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Requirements */}
      <section className="py-32 px-6">
        <Reveal>
          <div className="max-w-5xl mx-auto bg-white/5 border border-white/5 rounded-[3rem] p-10 md:p-20 relative overflow-hidden shadow-2xl group">
            {/* Subtle Inner Glow */}
            <div className="absolute -top-20 -right-20 w-[400px] h-[400px] bg-brand-pink/5 rounded-full blur-[80px] pointer-events-none group-hover:bg-brand-pink/10 transition-colors duration-1000"></div>
            
            <div className="text-center mb-16 relative z-10">
              <h2 className="text-2xl md:text-3xl font-medium text-white mb-4">こんな方の出演をお待ちしています</h2>
              <p className="text-gray-500 font-bold tracking-widest uppercase text-xs">Requirements</p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 relative z-10">
              <Reveal direction="left" delay={200}>
                <div className="bg-brand-dark/30 p-8 rounded-3xl hover:bg-brand-dark/50 transition-colors duration-300">
                  <h3 className="text-lg font-bold text-white mb-6 pb-2 border-b border-white/10 flex items-center gap-3">
                    <Sparkles className="w-4 h-4 text-brand-pink animate-pulse" /> 対象となる方
                  </h3>
                  <ul className="space-y-5">
                    {[
                      "映像作品に出演・活躍されている方",
                      "「エロ」を表現するクリエイター様",
                      "グラビア・配信等で活動中の方"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-300 font-light group/item">
                        <CheckCircle2 className="w-5 h-5 text-brand-pink/70 shrink-0 group-hover/item:text-brand-pink transition-colors" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal direction="right" delay={400}>
                <div className="bg-brand-dark/30 p-8 rounded-3xl hover:bg-brand-dark/50 transition-colors duration-300">
                  <h3 className="text-lg font-bold text-white mb-6 pb-2 border-b border-white/10 flex items-center gap-3">
                    <Sparkles className="w-4 h-4 text-brand-gold animate-pulse" /> こんな方におすすめ
                  </h3>
                  <ul className="space-y-5">
                     {[
                      "自分の言葉で想いを伝えたい方",
                      "新しいファン層を獲得したい方",
                      "告知したい作品やイベントがある方"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-300 font-light group/item">
                        <CheckCircle2 className="w-5 h-5 text-brand-gold/70 shrink-0 group-hover/item:text-brand-gold transition-colors" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 5. Talk Themes */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-medium text-white mb-8">Talk Themes</h2>
            <p className="text-gray-400 mb-16 font-light max-w-2xl mx-auto leading-relaxed">
              「話すのが苦手…」という方もご安心ください。プロのMCがサポートします。<br/>
              以下のようなテーマで、楽しくお話ししましょう。
            </p>
          </Reveal>
          
          <div className="flex flex-wrap justify-center gap-4">
            {[
              "「初めての現場」での裏話・ハプニング",
              "実はこれが好き！私のマニアックな性癖",
              "プライベートでの「理想のデート」",
              "業界に入ってよかったこと、大変だったこと",
              "リスナーからのお悩み相談コーナー"
            ].map((theme, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="bg-white/5 border border-white/5 px-6 py-4 rounded-2xl text-gray-300 text-sm md:text-base font-light hover:bg-white/10 transition-all duration-300 cursor-default shadow-sm hover:scale-105 hover:text-white">
                  {theme}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Flow */}
      <section className="py-32 px-6 bg-brand-base/20">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-medium text-center mb-20">出演までの流れ</h2>
          </Reveal>
          
          <div className="grid md:grid-cols-4 gap-6 relative">
             {/* Connector Line (Desktop) */}
            <div className="hidden md:block absolute top-10 left-0 w-full h-px bg-white/10 -z-1"></div>

            {[
              { step: "01", title: "お問い合わせ", desc: "XのDMまたはフォームより簡単エントリー。" },
              { step: "02", title: "打ち合わせ", desc: "出演条件やNG項目のすり合わせ（オンライン可）。" },
              { step: "03", title: "収録", desc: "都内スタジオにて収録（約60分〜90分）。" },
              { step: "04", title: "編集・公開", desc: "プロによる編集後、配信開始。告知素材もお渡しします。" }
            ].map((item, i) => (
              <Reveal key={i} delay={i * 200}>
                <div className="relative group text-center bg-brand-dark p-6 rounded-2xl border border-white/5 shadow-lg hover:-translate-y-2 transition-transform duration-500">
                  <div className="w-12 h-12 bg-white/5 border border-white/10 text-white font-medium flex items-center justify-center rounded-full mx-auto mb-6 relative z-10 group-hover:border-brand-pink/50 group-hover:bg-brand-pink/10 transition-all duration-500 group-hover:scale-110">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-sm text-gray-400 font-light leading-relaxed">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="py-32 px-6">
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <h2 className="text-3xl font-medium text-center mb-16">よくある質問</h2>
          </Reveal>
          
          <div className="space-y-4">
            {[
              {
                q: "ギャランティは出ますか？",
                a: "はい、規定の謝礼をお支払いいたします。また、相互プロモーション枠としての出演（金銭なしでの宣伝交換）も可能です。ご相談ください。"
              },
              {
                q: "所属事務所を通す必要がありますか？",
                a: "事務所所属の方は、必ずマネージャー様の許可をいただいた上でご応募いただくか、事務所経由でお問い合わせください。"
              },
              {
                q: "過激な表現は必須ですか？",
                a: "いいえ、あくまで「認知拡大」が目的ですので、ご本人が話したくない内容は一切強要しません。ポップで楽しいトークを目指しています。"
              }
            ].map((faq, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="bg-white/5 rounded-2xl p-8 hover:bg-white/10 transition-all border border-white/5 hover:border-brand-pink/20 group">
                  <h3 className="flex items-start gap-4 text-base md:text-lg font-bold text-white mb-3 group-hover:text-brand-pink transition-colors">
                    <span className="text-brand-pink/70 font-display italic">Q.</span>
                    {faq.q}
                  </h3>
                  <p className="text-gray-400 pl-8 leading-relaxed font-light text-sm">
                    {faq.a}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Footer CTA */}
      <section className="py-32 px-6 relative overflow-hidden text-center">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-base to-brand-dark pointer-events-none"></div>
        {/* Animated glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[300px] bg-brand-pink/5 blur-[100px] animate-pulse-slow"></div>
        
        <div className="max-w-4xl mx-auto relative z-10">
          <Reveal>
            <h2 className="text-3xl md:text-5xl font-medium text-white mb-8 leading-tight">
              あなたの「声」が、<br />
              誰かの「推し」になる。
            </h2>
            <p className="text-lg text-gray-400 mb-16 font-light">
              まずは気軽にお話ししてみませんか？<br />
              ご質問だけでも大歓迎です。
            </p>
          </Reveal>
          
          <Reveal delay={200}>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <a 
                href={TWITTER_PROFILE_URL}
                target="_blank" 
                rel="noopener noreferrer"
                className="relative w-full sm:w-auto group overflow-hidden rounded-full"
              >
                 <div className="relative bg-black hover:bg-gray-900 border border-white/20 text-white px-10 py-4 font-medium text-lg transition-all flex items-center justify-center gap-3 shadow-lg shadow-black/50 transform hover:scale-105 active:scale-95 duration-300">
                    {/* Shimmer */}
                   <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:animate-shimmer"></div>
                   <Twitter className="w-6 h-6 fill-current relative z-10" />
                   <span className="relative z-10">X(Twitter)をフォロー</span>
                 </div>
              </a>
              <button className="w-full sm:w-auto bg-white/5 hover:bg-white/10 text-white border border-white/10 px-10 py-4 rounded-full font-medium text-lg transition-all flex items-center justify-center gap-3 hover:border-white hover:scale-105 duration-300">
                <ExternalLink className="w-5 h-5" />
                応募フォームはこちら
              </button>
            </div>
          </Reveal>
          
          <Reveal delay={400}>
            <p className="mt-24 text-[10px] text-gray-500 font-bold tracking-[0.2em] uppercase hover:text-gray-400 transition-colors">
              © 2024 ERO LABO Production. All rights reserved.
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
};