import React from "react";
import { ArrowRight, Sparkles, Trophy, MousePointerClick, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

interface HeroProps {
  onActionClick: (targetTab: string) => void;
  onOpenConsultForm: () => void;
}

export default function Hero({ onActionClick, onOpenConsultForm }: HeroProps) {
  return (
    <section className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-b from-blue-50/40 via-white to-white">
      {/* Background Graphic Decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-20 right-10 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-40 left-10 w-80 h-80 bg-emerald-50/40 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            {/* Tag Badge */}
            <motion.div
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold"
            >
              <Sparkles className="w-4.5 h-4.5 text-blue-500" />
              <span>소상공인 1:1 마케팅 혁신 솔루션</span>
            </motion.div>

            {/* Core Big Title */}
            <div className="space-y-4">
              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-zinc-900 leading-[1.15]"
              >
                매출로 증명하는 <br />
                <span className="text-blue-600 relative inline-block">
                  초개인화 자동화
                  <span className="absolute left-0 bottom-1.5 h-3 w-full bg-blue-100 -z-10 rounded-full opacity-60" />
                </span>{" "}
                마케팅
              </motion.h1>
              
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                className="text-base sm:text-lg md:text-xl text-zinc-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal"
              >
                흘러가는 방문객을 단골로 만드는 카카오 알림톡 자동화 시스템부터 <br className="hidden sm:inline" />
                실질적인 매출 상승 성과를 이끄는 1:1 스페셜리스트 밀착 케어를 만나보세요.
              </motion.p>
            </div>

            {/* Core Landing CTAs */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
              className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
              id="hero-cta-buttons"
            >
              {/* Primary CTA */}
              <button
                id="hero-primary-cta"
                onClick={onOpenConsultForm}
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-blue-600 text-white font-bold hover:bg-blue-700 active:scale-[0.98] transition-all duration-200 shadow-md shadow-blue-200 cursor-pointer text-base sm:text-lg"
              >
                <span>3초 만에 무료 상담 신청하기</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              {/* Secondary CTA */}
              <button
                id="hero-secondary-cta"
                onClick={() => onActionClick("service")}
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white text-zinc-800 border border-zinc-200 font-bold hover:bg-zinc-50 hover:border-zinc-300 active:scale-[0.98] transition-all duration-200 cursor-pointer text-base sm:text-lg"
              >
                <span>1분 만에 우리 매장 무료 진단</span>
                <MousePointerClick className="w-5 h-5 text-zinc-500" />
              </button>
            </motion.div>

            {/* Minimal Trust Indicator Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 text-zinc-500 text-sm"
              id="hero-trust-badges"
            >
              <div className="flex items-center gap-1.5">
                <Trophy className="w-4 h-4 text-amber-500" />
                <span>평균 매출 상승폭 <strong className="text-zinc-800 font-semibold">+168%</strong></span>
              </div>
              <div className="flex items-center gap-1.5 border-l border-zinc-200 pl-4">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>위중 노쇼 발생율 <strong className="text-zinc-800 font-semibold">-92%</strong> 감소</span>
              </div>
            </motion.div>
          </div>

          {/* Hero Right Visual Column */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            {/* Ambient Graphic Frameless Asset */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative w-full max-w-sm sm:max-w-md aspect-square rounded-3xl overflow-hidden shadow-2xl bg-zinc-100"
            >
              {/* Unsplash warmth-filled Small Biz interaction photo */}
              <img
                src="https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=800"
                alt="Chic Direction Small Business Marketing Synergy"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/60 via-zinc-900/10 to-transparent" />
              
              {/* Interactive Floating Badge on Image */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-4 rounded-2xl flex items-center gap-3.5 shadow-lg border border-white/20">
                <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-white text-lg font-bold">
                  ✓
                </div>
                <div>
                  <h4 className="font-bold text-zinc-900 text-sm">실시간 고객 맞춤 피드백 작동 중</h4>
                  <p className="text-zinc-500 text-xs mt-0.5">상담 대기 및 쿠폰 리마인더 발송률 99.8%</p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
