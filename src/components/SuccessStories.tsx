import React, { useState } from "react";
import { SUCCESS_CASES } from "../data";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  CartesianGrid
} from "recharts";
import { TrendingUp, Percent, MapPin, Sparkles, Filter, Smile } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function SuccessStories() {
  const [selectedCategory, setSelectedCategory] = useState<string>("전체");
  
  const categories = ["전체", "F&B", "뷰티/헤어", "쇼핑몰"];

  const filteredCases = selectedCategory === "전체" 
    ? SUCCESS_CASES 
    : SUCCESS_CASES.filter(sc => sc.category === selectedCategory);

  return (
    <section className="py-20 bg-white" id="service-portfolio">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-4 max-w-2xl">
            <span className="text-blue-600 font-bold text-sm tracking-wider uppercase">PORTFOLIO</span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-zinc-900">
              이미 성장 가속도를 겪은 사장님들의 실제 지표
            </h2>
            <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
              시크 디렉션의 마케팅 자동화 및 매장 밀착 케어를 적용한 이후 <br />
              매출, 노쇼 감소 등 비즈니스 코어 지표가 수직 상승한 리얼 성공 기록을 직접 확인해보세요.
            </p>
          </div>

          {/* Quick Filter tabs */}
          <div className="flex flex-wrap items-center gap-1.5 bg-zinc-50 border border-zinc-100 p-1.5 rounded-2xl" id="portfolio-quick-tabs">
            {categories.map((cat) => (
              <button
                key={cat}
                id={`filter-tab-${cat}`}
                onClick={() => setSelectedCategory(cat)}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-blue-600 text-white shadow-md shadow-blue-100"
                    : "text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100/60"
                }`}
              >
                {cat === "전체" && <Filter className="w-3.5 h-3.5" />}
                <span>{cat}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Success Stories grid with dynamic graphics */}
        <div className="grid grid-cols-1 gap-12" id="portfolio-cases-list">
          <AnimatePresence mode="popLayout">
            {filteredCases.map((story) => (
              <motion.div
                key={story.id}
                id={`success-case-item-${story.id}`}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-zinc-50 border border-zinc-100 rounded-3xl p-6 sm:p-10 shadow-sm"
              >
                {/* Meta details - Left side (Span 5) */}
                <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    {/* Store Title Bar */}
                    <div className="flex items-center gap-2.5">
                      <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-bold">
                        {story.category}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-zinc-500 font-medium">
                        <MapPin className="w-3.5 h-3.5" />
                        {story.location}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 tracking-tight">
                      {story.storeName}
                    </h3>

                    {/* Challenge vs Solution display cards */}
                    <div className="space-y-3.5">
                      {/* Challenge */}
                      <div className="bg-white rounded-2xl p-4 border border-zinc-100 space-y-1">
                        <span className="text-orange-500 font-bold text-xs">도전 과제 (Challenge)</span>
                        <p className="text-zinc-600 text-xs sm:text-sm leading-relaxed">{story.challenge}</p>
                      </div>

                      {/* Solution */}
                      <div className="bg-blue-600/5 rounded-2xl p-4 border border-blue-100 space-y-1">
                        <span className="text-blue-600 font-bold text-xs">해결 방안 (Solution)</span>
                        <p className="text-zinc-700 text-xs sm:text-sm leading-relaxed font-medium">{story.solution}</p>
                      </div>
                    </div>
                  </div>

                  {/* Dramatic highlight metric */}
                  <div className="pt-4 border-t border-zinc-200/60 flex items-center justify-between">
                    <div>
                      <span className="text-zinc-500 text-3xs tracking-wider uppercase">{story.period}</span>
                      <span className="text-blue-600 font-extrabold text-3xl sm:text-4xl block tracking-tight">
                        {story.growth}
                      </span>
                    </div>
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 flex items-center justify-center rounded-2xl">
                      <TrendingUp className="w-6 h-6" />
                    </div>
                  </div>
                </div>

                {/* Live Recharts Analytics Chart - Right side (Span 7) */}
                <div className="lg:col-span-7 bg-white border border-zinc-100 rounded-2xl p-6 flex flex-col justify-between shadow-xs">
                  <div>
                    <h4 className="font-bold text-zinc-800 text-sm tracking-tight mb-1">
                      시크 디렉션 적용 전후 지표 트래킹
                    </h4>
                    <p className="text-zinc-500 text-xs">월별 주기로 분석한 실제 매장 트래픽 및 퍼포먼스 성장 그래프</p>
                  </div>

                  {/* Chart Drawing using Recharts */}
                  <div className="h-64 sm:h-72 w-full my-6 flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      {/* Sub-chart decisions by store metrics */}
                      {story.category === "F&B" ? (
                        <AreaChart data={story.chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                          <defs>
                            <linearGradient id="gradientFB" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#3182F6" stopOpacity={0.4}/>
                              <stop offset="95%" stopColor="#3182F6" stopOpacity={0.0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F4F4F5" />
                          <XAxis dataKey="month" stroke="#94A3B8" fontSize={11} tickLine={false} />
                          <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} />
                          <Tooltip 
                            contentStyle={{ backgroundColor: "#18181B", borderRadius: "12px", border: "none" }}
                            labelStyle={{ color: "#94A3B8", fontWeight: "bold", fontSize: "11px" }}
                            itemStyle={{ color: "#FFFFFF", fontSize: "13px" }}
                            formatter={(value) => [`${value}만원`, "월 매출"]}
                          />
                          <Area type="monotone" dataKey="sales" stroke="#3182F6" strokeWidth={3} fillOpacity={1} fill="url(#gradientFB)" />
                        </AreaChart>
                      ) : story.category === "뷰티/헤어" ? (
                        <BarChart data={story.chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F4F4F5" />
                          <XAxis dataKey="month" stroke="#94A3B8" fontSize={11} tickLine={false} />
                          <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} />
                          <Tooltip 
                            contentStyle={{ backgroundColor: "#18181B", borderRadius: "12px", border: "none" }}
                            labelStyle={{ color: "#94A3B8", fontWeight: "bold", fontSize: "11px" }}
                            itemStyle={{ color: "#FFFFFF", fontSize: "13px" }}
                            formatter={(value) => [`${value}%`, "예약 미이행 노쇼율"]}
                          />
                          <Bar dataKey="noshow" fill="#EF4444" radius={[6, 6, 0, 0]} barSize={28} />
                        </BarChart>
                      ) : (
                        <AreaChart data={story.chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                          <defs>
                            <linearGradient id="gradientMall" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#10B981" stopOpacity={0.4}/>
                              <stop offset="95%" stopColor="#10B981" stopOpacity={0.0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F4F4F5" />
                          <XAxis dataKey="month" stroke="#94A3B8" fontSize={11} tickLine={false} />
                          <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} />
                          <Tooltip 
                            contentStyle={{ backgroundColor: "#18181B", borderRadius: "12px", border: "none" }}
                            labelStyle={{ color: "#94A3B8", fontWeight: "bold", fontSize: "11px" }}
                            itemStyle={{ color: "#FFFFFF", fontSize: "13px" }}
                            formatter={(value) => [`${value}%`, "구매 전환율"]}
                          />
                          <Area type="monotone" dataKey="rate" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#gradientMall)" />
                        </AreaChart>
                      )}
                    </ResponsiveContainer>
                  </div>

                  {/* Summary caption info */}
                  <div className="bg-zinc-50 rounded-xl p-3.5 flex items-center justify-between text-2xs sm:text-xs">
                    <span className="text-zinc-500 font-medium select-none">📊 시크 디렉션 성과 보정 알고리즘 실 기록 적용</span>
                    <span className="text-blue-600 font-bold">오차율 0.02% 미만 신뢰 입증</span>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
