import React from "react";
import { Cpu, Users, ArrowUpRight, Zap, PiggyBank, HeartHandshake } from "lucide-react";
import { motion } from "motion/react";

export default function CoreStrengths() {
  const strengths = [
    {
      icon: Cpu,
      title: "무료 초개인화 자동화 솔루션 (SaaS)",
      badge: "비용 리스크 Zero",
      description: "고객 방문 분석부터 자동 쿠폰 발송, 노쇼 방지 리마인드까지 사람의 손 없이 완벽하게 자동 작동합니다.",
      metrics: [
        { label: "시스템 구축비용", value: "0원", highlight: true },
        { label: "고객 가상 대응율", value: "100%", highlight: false },
        { label: "쿠폰 응답률 증가", value: "+45% 이상", highlight: false }
      ],
      features: ["카카오 신규등록 연동", "스마트 미구매 방문 알림", "개인 맞춤 웹 푸시봇"],
      color: "blue"
    },
    {
      icon: Users,
      title: "성과 기반 1:1 밀착 마케팅 대행",
      badge: "매출 동반 성장",
      description: "전담 마케터가 매장의 전반적인 브랜딩, 플레이스 최적화, 타겟팅 광고 설계까지 원스톱으로 집중 대행합니다.",
      metrics: [
        { label: "초기 마케팅대행비", value: "0원", highlight: true },
        { label: "노쇼 방지 감소폭", value: "-92%", highlight: false },
        { label: "목표 대비 유입율", value: "2.5배", highlight: false }
      ],
      features: ["초밀착 네이버/인스타 최적화", "맞춤형 헤드 카피 카피라이팅", "성과 비례 수수료 정산"],
      color: "emerald"
    }
  ];

  return (
    <section className="py-20 bg-zinc-50 border-y border-zinc-100">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-blue-600 font-bold text-sm tracking-wider uppercase">CORE SERVICES</span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-zinc-900">
            소상공인 맞춤 두 가지 핵심 성장 동력
          </h2>
          <p className="text-zinc-600 text-base sm:text-lg">
            도입 비용에 대한 부담을 100% 제거했습니다. 나의 업종과 성장 목표에 맞는 최적의 플랜을 선택해보세요.
          </p>
        </div>

        {/* Strength Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="strengths-grid">
          {strengths.map((item, index) => {
            const IconComponent = item.icon;
            const isBlue = item.color === "blue";
            
            return (
              <motion.div
                key={index}
                id={`strength-card-${index}`}
                whileHover={{ y: -6, scale: 1.015, transition: { duration: 0.2 } }}
                whileTap={{ scale: 0.98 }}
                className="bg-white rounded-3xl p-8 border border-zinc-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top Row badge & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`p-3 rounded-2xl ${
                      isBlue ? "bg-blue-50 text-blue-600" : "bg-emerald-50 text-emerald-600"
                    }`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      isBlue ? "bg-blue-50 text-blue-600" : "bg-emerald-50 text-emerald-600"
                    }`}>
                      {item.badge}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 tracking-tight leading-snug mb-3">
                    {item.title}
                  </h3>
                  <p className="text-zinc-600 text-sm sm:text-base leading-relaxed mb-6">
                    {item.description}
                  </p>

                  {/* Core Metrics Visual Block */}
                  <div className="grid grid-cols-3 gap-3 p-4 bg-zinc-50 rounded-2xl mb-6">
                    {item.metrics.map((metric, mIdx) => (
                      <div key={mIdx} className="text-center">
                        <div className={`text-lg sm:text-xl font-extrabold tracking-tight ${
                          metric.highlight 
                            ? isBlue ? "text-blue-600" : "text-emerald-600"
                            : "text-zinc-900"
                        }`}>
                          {metric.value}
                        </div>
                        <div className="text-zinc-500 text-2xs sm:text-xs mt-1 font-medium">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Features & Small Footer inside card */}
                <div>
                  <div className="border-t border-zinc-100 pt-5 space-y-3">
                    <h4 className="text-zinc-800 text-xs sm:text-sm font-semibold mb-2">대표 제공 혜택:</h4>
                    <div className="flex flex-wrap gap-2">
                      {item.features.map((feature, fIdx) => (
                        <span 
                          key={fIdx}
                          className="inline-flex items-center gap-1 text-2xs sm:text-xs px-2.5 py-1 bg-zinc-100 text-zinc-700 font-medium rounded-lg"
                        >
                          <Zap className="w-3 h-3 text-zinc-500" />
                          <span>{feature}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
