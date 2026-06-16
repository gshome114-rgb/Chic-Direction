import React, { useState, useEffect } from "react";
import { SIMULATION_INDUSTRIES } from "../data";
import { SimulationIndustry } from "../types";
import { 
  QrCode, 
  MessageSquareText, 
  BellRing, 
  TrendingUp, 
  CalendarCheck, 
  Clock, 
  Smile, 
  Sparkles, 
  ShoppingCart, 
  Send, 
  Zap, 
  CheckCircle,
  Play,
  RotateCcw,
  Sparkle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Helper map to dynamically resolve Lucide Icons safely
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  QrCode,
  MessageSquareText,
  BellRing,
  TrendingUp,
  CalendarCheck,
  Clock,
  Smile,
  Sparkles,
  ShoppingCart,
  Send,
  Zap,
  CheckCircle
};

export default function Simulation() {
  const [selectedIndustryId, setSelectedIndustryId] = useState<string>("fb");
  const [currentActiveStep, setCurrentActiveStep] = useState<number>(0);
  const [isSimulating, setIsSimulating] = useState<boolean>(true);
  const [simulatedLog, setSimulatedLog] = useState<string[]>([]);

  const activeIndustry = SIMULATION_INDUSTRIES.find(ind => ind.id === selectedIndustryId) || SIMULATION_INDUSTRIES[0];

  // Manual reset of simulation
  const restartSimulation = () => {
    setCurrentActiveStep(0);
    setIsSimulating(true);
    setSimulatedLog([`[${activeIndustry.name}] 마케팅 자동화 모델 시뮬레이션을 시작합니다.`]);
  };

  useEffect(() => {
    restartSimulation();
  }, [selectedIndustryId]);

  // Stepping mechanism with progress delay
  useEffect(() => {
    if (!isSimulating) return;

    const timer = setTimeout(() => {
      if (currentActiveStep < activeIndustry.steps.length - 1) {
        const nextStep = currentActiveStep + 1;
        setCurrentActiveStep(nextStep);
        setSimulatedLog(prev => [
          ...prev,
          `✓ [단계 ${nextStep + 1}] ${activeIndustry.steps[nextStep].title}이(가) 활성화되었습니다.`
        ]);
      } else {
        setIsSimulating(false);
        setSimulatedLog(prev => [
          ...prev,
          `★ 시뮬레이션 완료! 결과: ${activeIndustry.expectedResult}`
        ]);
      }
    }, 2800);

    return () => clearTimeout(timer);
  }, [currentActiveStep, isSimulating, selectedIndustryId]);

  return (
    <section className="py-20 bg-white" id="service-simulation">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Group */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-blue-600 font-bold text-sm tracking-wider uppercase">INTERACTIVE DEMO</span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-zinc-900">
            3초 만에 유입되는 인터랙티브 마케팅 시뮬레이션
          </h2>
          <p className="text-zinc-600 text-base sm:text-lg">
            업종만 선택해보세요. 고객이 매장에 들어와 알림톡을 받고, 다시 재방문하는 전 과정이 실시간 자동화되어 작동하는 모형 위젯입니다.
          </p>
        </div>

        {/* Dynamic Widget Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Controls and Selectors - Left Col */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-6 bg-zinc-50 border border-zinc-100 rounded-3xl p-6 sm:p-8">
            <div className="space-y-6">
              <h3 className="font-bold text-lg text-zinc-900">내 매장 업종 선택해보기</h3>
              
              {/* Vertical Selection Tabs */}
              <div className="space-y-2.5" id="simulation-industry-tabs">
                {SIMULATION_INDUSTRIES.map((industry) => (
                  <button
                    key={industry.id}
                    id={`industry-select-btn-${industry.id}`}
                    onClick={() => setSelectedIndustryId(industry.id)}
                    className={`w-full flex items-center justify-between p-4 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                      selectedIndustryId === industry.id
                        ? "bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-100"
                        : "bg-white text-zinc-700 border-zinc-100 hover:border-zinc-300 hover:bg-zinc-50/70"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{industry.emoji}</span>
                      <span className="font-bold text-sm sm:text-base">{industry.name}</span>
                    </div>
                    {selectedIndustryId === industry.id && (
                      <motion.div layoutId="selectedIndustryMark" className="w-2.5 h-2.5 rounded-full bg-white" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Run Logs Display Panel */}
            <div className="space-y-4 pt-1 border-t border-zinc-200/50">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-500 tracking-wider">실시간 시뮬레이션 상태창</span>
                <button
                  id="simulate-restart-btn"
                  onClick={restartSimulation}
                  className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 font-bold cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>재실행</span>
                </button>
              </div>
              
              <div className="bg-zinc-950 rounded-2xl p-4 h-44 overflow-y-auto font-mono text-2xs sm:text-xs text-zinc-400 space-y-2 border border-zinc-900 shadow-inner">
                {simulatedLog.map((log, idx) => (
                  <div key={idx} className={log.startsWith("★") ? "text-emerald-400 font-bold" : ""}>
                    {log}
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Interactive Simulation Map - Right Col */}
          <div className="lg:col-span-8 bg-zinc-950 text-white rounded-3xl p-6 sm:p-10 flex flex-col justify-between overflow-hidden relative shadow-2xl">
            
            {/* Background Tech Network grid overlays */}
            <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-25 pointer-events-none" />

            {/* Simulated Live Stage Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-800/80 pb-6 z-10">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{activeIndustry.emoji}</span>
                  <h3 className="font-extrabold text-xl sm:text-2xl tracking-tight text-white">
                    {activeIndustry.name} 자동 마케팅 여정
                  </h3>
                </div>
                <p className="text-zinc-500 text-xs sm:text-sm mt-1">고객의 동선을 따라 전개되는 자동화 실시간 시뮬레이션입니다.</p>
              </div>

              {/* Status Badge */}
              <div className="flex items-center gap-2">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-2xs sm:text-xs font-semibold ${
                  isSimulating 
                    ? "bg-blue-500/20 text-blue-400 border border-blue-500/30 animate-pulse" 
                    : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                }`}>
                  <span className={`w-2 h-2 rounded-full ${isSimulating ? "bg-blue-400" : "bg-emerald-400"}`} />
                  <span>{isSimulating ? "시스템 연동 모형 구동 중" : "전체 시뮬레이션 완료"}</span>
                </span>
              </div>
            </div>

            {/* Stepper Timeline Graphics */}
            <div className="py-12 relative z-10" id="simulation-stepper-visual">
              
              {/* Steppers Layout */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
                {activeIndustry.steps.map((step, idx) => {
                  const Icon = iconMap[step.icon];
                  const isCompleted = idx < currentActiveStep;
                  const isActive = idx === currentActiveStep;
                  const isFuture = idx > currentActiveStep;

                  return (
                    <div key={idx} className="relative flex flex-col items-center text-center group">
                      
                      {/* Connection Line */}
                      {idx < activeIndustry.steps.length - 1 && (
                        <div className="hidden md:block absolute left-[65%] top-7 w-[70%] h-0.5 bg-zinc-800 -z-0">
                          {isCompleted && (
                            <motion.div
                              initial={{ width: "0%" }}
                              animate={{ width: "100%" }}
                              transition={{ duration: 1 }}
                              className="h-full bg-blue-500"
                            />
                          )}
                        </div>
                      )}

                      {/* Step Circle Icon Container */}
                      <div className={`relative w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 z-10 ${
                        isActive 
                          ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30 ring-4 ring-blue-500/20 scale-110" 
                          : isCompleted 
                            ? "bg-emerald-600 text-white" 
                            : "bg-zinc-800 text-zinc-500"
                      }`}>
                        {Icon ? <Icon className="w-5 h-5" /> : <div className="w-5 h-5 rounded-full bg-zinc-500" />}

                        {/* Step Number Tag */}
                        <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-zinc-900 border border-zinc-700 flex items-center justify-center text-3xs font-bold text-zinc-300 shadow">
                          {idx + 1}
                        </span>
                      </div>

                      {/* Step Information Card Text */}
                      <div className="mt-4 space-y-1">
                        <h4 className={`font-bold text-xs sm:text-sm tracking-tight ${
                          isActive ? "text-blue-400" : isCompleted ? "text-emerald-400" : "text-zinc-400"
                        }`}>
                          {step.title}
                        </h4>
                        <p className="text-zinc-500 text-2xs sm:text-xs leading-relaxed max-w-[160px] mx-auto text-center font-normal">
                          {step.description}
                        </p>
                      </div>

                    </div>
                  );
                })}
              </div>

            </div>

            {/* Expected Simulation Result Block */}
            <div className="bg-zinc-900 border border-zinc-800/80 rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 z-10 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
                  <Sparkle className="w-5 h-5 animate-spin" style={{ animationDuration: "6s" }} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-xs sm:text-sm tracking-tight">예상 자동화 마케팅 달성 성과</h4>
                  <p className="text-zinc-500 text-2xs sm:text-xs mt-0.5">매 월 자동으로 정착 및 발생하게 될 소상공인 실 지표</p>
                </div>
              </div>
              <div className="text-center sm:text-right">
                <span className="text-emerald-400 font-extrabold text-base sm:text-lg block tracking-tight">
                  {activeIndustry.expectedResult}
                </span>
                <span className="text-zinc-500 text-3xs tracking-wider uppercase">EXPECTED METRICS</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
