import React from "react";
import { PRICING_PLANS } from "../data";
import { Check, Info, Sparkles, Star } from "lucide-react";
import { motion } from "motion/react";

interface PricingProps {
  onPlanSelect: (planType: string) => void;
}

export default function Pricing({ onPlanSelect }: PricingProps) {
  return (
    <section className="py-20 bg-zinc-50 border-t border-zinc-100" id="service-pricing">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-blue-600 font-bold text-sm tracking-wider uppercase">PRICING POLICY</span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-zinc-900">
            소상공인 맞춤형 안심 요금 모델
          </h2>
          <p className="text-zinc-600 text-base sm:text-lg">
            매월 고정으로 나가는 마케팅 대행 지출이 무서우셨나요? <br />
            초기 비용은 평생 0원, 오직 실매출 상승액에 연동되는 초합리적 요금제를 제안합니다.
          </p>
        </div>

        {/* Pricing Cards Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch" id="pricing-grid">
          {PRICING_PLANS.map((plan, index) => (
            <motion.div
              key={index}
              id={`pricing-card-${index}`}
              whileHover={{ y: -6, scale: 1.015, transition: { duration: 0.2 } }}
              whileTap={{ scale: 0.98 }}
              className={`relative bg-white rounded-3xl p-8 sm:p-10 border transition-all duration-300 flex flex-col justify-between ${
                plan.recommended
                  ? "border-blue-600 shadow-xl ring-2 ring-blue-600/10 shadow-blue-100/50"
                  : "border-zinc-100 shadow-sm hover:shadow-lg"
              }`}
            >
              {/* Badge for Recommended Plan */}
              {plan.badge && (
                <span className={`absolute -top-3.5 left-8 px-4 py-1.5 rounded-full text-xs font-bold shadow-sm ${
                  plan.recommended
                    ? "bg-blue-600 text-white"
                    : "bg-zinc-200 text-zinc-700"
                }`}>
                  {plan.badge}
                </span>
              )}

              {/* Card Header */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-zinc-900 tracking-tight">
                    {plan.name}
                  </h3>
                  {plan.recommended && (
                    <div className="p-1.5 bg-blue-50 text-blue-600 rounded-full">
                      <Star className="w-5 h-5 fill-current" />
                    </div>
                  )}
                </div>

                <p className="text-zinc-500 text-sm mb-6 leading-relaxed">
                  {plan.tagline}
                </p>

                {/* Pricing tags */}
                <div className="flex items-baseline gap-1.5 mb-8 border-b border-zinc-100 pb-8">
                  <span className="text-3xl sm:text-4xl font-extrabold text-zinc-900 tracking-tight">
                    {plan.price === "0" ? "0원" : plan.price}
                  </span>
                  <span className="text-zinc-500 text-xs sm:text-sm">
                    / {plan.period}
                  </span>
                </div>

                {/* Features list */}
                <div className="space-y-4 mb-10" id={`pricing-features-list-${index}`}>
                  <h4 className="text-zinc-800 text-xs sm:text-sm font-semibold mb-2">포함된 핵심 핵심 스펙:</h4>
                  {plan.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-3 text-sm">
                      <div className={`p-0.5 rounded-full mt-0.5 ${
                        plan.recommended ? "bg-blue-50 text-blue-600" : "bg-zinc-100 text-zinc-600"
                      }`}>
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-zinc-600 leading-relaxed font-normal">
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div>
                <button
                  id={`pricing-action-btn-${index}`}
                  onClick={() => onPlanSelect(plan.type)}
                  className={`w-full py-4 rounded-2xl font-bold text-center active:scale-98 cursor-pointer transition-all duration-200 ${
                    plan.recommended
                      ? "bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-200"
                      : "bg-zinc-900 text-white hover:bg-zinc-800"
                  }`}
                >
                  {plan.ctaText}
                </button>

                {/* Safety Guarantee Info */}
                <p className="text-center text-3xs sm:text-2xs text-zinc-400 mt-4 flex items-center justify-center gap-1.5">
                  <Info className="w-3.5 h-3.5" />
                  <span>예약 정보 연동 및 실시간 쿠폰 트래킹 완전 무료 연계 보장</span>
                </p>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
