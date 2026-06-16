import React, { useState, useEffect } from "react";
import { 
  Building2, 
  Coins, 
  PhoneCall, 
  CheckCircle, 
  ChevronRight, 
  ChevronLeft, 
  Send, 
  Trash2, 
  ArrowRight,
  Sparkle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ContactFormProps {
  initialPlanType?: string;
  onClose?: () => void;
}

interface FormData {
  industry: string;
  budget: string;
  phone: string;
  issue: string;
  planPreference: string;
}

const STORAGE_KEY = "chic_direction_consult_draft";

const DEFAULT_FORM_DATA: FormData = {
  industry: "",
  budget: "",
  phone: "",
  issue: "",
  planPreference: "Agency"
};

export default function ContactForm({ initialPlanType, onClose }: ContactFormProps) {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [formData, setFormData] = useState<FormData>(DEFAULT_FORM_DATA);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Load draft from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setFormData(JSON.parse(saved));
        // Optionally guide user to step 2 if they already selected industry
        const draft = JSON.parse(saved) as FormData;
        if (draft.industry) {
          showToast("이전에 작성 중이던 내역을 불러왔습니다.");
        }
      }
    } catch (e) {
      console.error("Local draft read error", e);
    }
  }, []);

  // Save draft to localStorage on change
  useEffect(() => {
    if (!isSubmitted) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
    }
  }, [formData, isSubmitted]);

  // Adjust prefilled plan choice
  useEffect(() => {
    if (initialPlanType) {
      setFormData(prev => ({ ...prev, planPreference: initialPlanType }));
    }
  }, [initialPlanType]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const updateField = (key: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleNext = () => {
    if (currentStep === 1 && !formData.industry) {
      showToast("내 업종을 선택해주세요!");
      return;
    }
    if (currentStep === 2 && !formData.budget) {
      showToast("대략적인 마케팅 예산 구간을 선택해주세요!");
      return;
    }
    setCurrentStep(prev => Math.min(prev + 1, 3));
  };

  const handleBack = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleResetDraft = () => {
    setFormData(DEFAULT_FORM_DATA);
    setCurrentStep(1);
    localStorage.removeItem(STORAGE_KEY);
    showToast("입력 중이던 임시 저장 데이터를 초기화했습니다.");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.phone) {
      showToast("연락처를 성실히 기입해주세요!");
      return;
    }
    if (formData.phone.length < 9) {
      showToast("올바른 연락처 형식을 입력해주세요.");
      return;
    }

    // Success flow
    setIsSubmitted(true);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <section className="py-16 bg-zinc-50 border-t border-zinc-100" id="service-contact">
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Toast Notification HUD */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-zinc-900 border border-zinc-800 text-white px-5 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs sm:text-sm font-semibold font-sans"
            >
              <Sparkle className="w-4 h-4 text-blue-400 animate-spin" />
              <span>{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dynamic Inner Card Form */}
        <div className="bg-white rounded-3xl border border-zinc-100 shadow-xl overflow-hidden p-6 sm:p-10 relative">
          
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.div
                key="form-stage"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-8"
              >
                {/* Form Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-100 pb-6">
                  <div>
                    <h3 className="font-extrabold text-2xl tracking-tight text-zinc-900">
                      1분 맞춤형 무료 진단 신청
                    </h3>
                    <p className="text-zinc-500 text-xs sm:text-sm mt-1">
                      간단한 3단계 응답만 완료하시면 매장 분석 가이드를 무료로 송부해 드립니다.
                    </p>
                  </div>

                  {/* Temporary Reset utility */}
                  <button
                    type="button"
                    id="form-reset-draft-btn"
                    onClick={handleResetDraft}
                    className="self-start sm:self-auto inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-red-500 font-medium transition-colors duration-200 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>입력 초기화</span>
                  </button>
                </div>

                {/* Step Indicator Header bar */}
                <div className="flex items-center gap-2 mb-2" id="form-stepper-progress">
                  {[1, 2, 3].map((step) => (
                    <React.Fragment key={step}>
                      <div className="flex items-center gap-2">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                          currentStep === step 
                            ? "bg-blue-600 text-white shadow-md shadow-blue-100 ring-4 ring-blue-500/20" 
                            : currentStep > step 
                              ? "bg-emerald-500 text-white" 
                              : "bg-zinc-100 text-zinc-400"
                        }`}>
                          {currentStep > step ? "✓" : step}
                        </div>
                        <span className={`text-xs font-bold ${
                          currentStep === step ? "text-zinc-900" : "text-zinc-400"
                        }`}>
                          {step === 1 ? "업종 선택" : step === 2 ? "예산 범위" : "연락 정보"}
                        </span>
                      </div>
                      {step < 3 && <div className="flex-1 h-0.5 bg-zinc-100" />}
                    </React.Fragment>
                  ))}
                </div>

                {/* Form Elements */}
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* STEP 1: INDUSTRY SELECTOR */}
                  {currentStep === 1 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                      id="step1-container"
                    >
                      <div className="flex items-center gap-2 text-zinc-800 font-bold mb-2.5">
                        <Building2 className="w-5 h-5 text-blue-600" />
                        <span>Q1. 현재 운영 중이신 대표 업종은 무엇인가요?</span>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {[
                          { id: "F&B", label: "F&B (카페/외식)", emoji: "☕" },
                          { id: "beauty", label: "뷰티/헤어/네일", emoji: "💈" },
                          { id: "mall", label: "쇼핑몰/이커머스", emoji: "🛍️" },
                          { id: "etc", label: "일반 서비스/기타", emoji: "✨" }
                        ].map((ind) => (
                          <button
                            type="button"
                            key={ind.id}
                            id={`option-ind-${ind.id}`}
                            onClick={() => updateField("industry", ind.label)}
                            className={`p-5 rounded-2xl border text-center transition-all duration-200 cursor-pointer flex flex-col items-center gap-3 ${
                              formData.industry === ind.label
                                ? "bg-blue-50 border-blue-600 text-blue-600 font-bold ring-2 ring-blue-600/10"
                                : "bg-white border-zinc-100 text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50"
                            }`}
                          >
                            <span className="text-2xl">{ind.emoji}</span>
                            <span className="text-xs sm:text-sm tracking-tight leading-tight">{ind.label}</span>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 2: BUDGET SELECTOR */}
                  {currentStep === 2 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                      id="step2-container"
                    >
                      <div className="flex items-center gap-2 text-zinc-800 font-bold mb-2.5">
                        <Coins className="w-5 h-5 text-blue-600" />
                        <span>Q2. 월 평균 집행 가능한 예상 마케팅 예산이 궁금합니다.</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {[
                          "50만원 미만 (스타터 권장)",
                          "50만원 ~ 150만원",
                          "150만원 이상 (대행 최적화)"
                        ].map((budgetRange) => (
                          <button
                            type="button"
                            key={budgetRange}
                            id={`option-budget-${budgetRange}`}
                            onClick={() => updateField("budget", budgetRange)}
                            className={`p-4 rounded-2xl border transition-all duration-200 text-left cursor-pointer flex items-center justify-between ${
                              formData.budget === budgetRange
                                ? "bg-blue-50 border-blue-600 text-blue-600 font-bold ring-2 ring-blue-600/10"
                                : "bg-white border-zinc-100 text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50"
                            }`}
                          >
                            <span className="text-xs sm:text-sm font-semibold">{budgetRange}</span>
                            {formData.budget === budgetRange && (
                              <div className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                            )}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 3: CONTACT INFORMATION & ISSUE FORM */}
                  {currentStep === 3 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-5"
                      id="step3-container"
                    >
                      <div className="flex items-center gap-2 text-zinc-800 font-bold">
                        <PhoneCall className="w-5 h-5 text-blue-600" />
                        <span>Q3. 최적의 상담 피드백을 위해 연락처와 현고민을 입력해주세요.</span>
                      </div>

                      <div className="space-y-4">
                        {/* Phone field */}
                        <div className="space-y-1.5">
                          <label className="text-zinc-600 text-xs font-bold" htmlFor="form-phone-input">연락처 및 대표자명</label>
                          <input
                            type="text"
                            id="form-phone-input"
                            placeholder="예: 010-1234-5678 / 홍길동 사장님"
                            value={formData.phone}
                            onChange={(e) => updateField("phone", e.target.value)}
                            className="w-full px-4 py-3.5 rounded-xl border border-zinc-200 focus:border-blue-600 focus:outline-hidden text-zinc-800 text-sm font-medium"
                            required
                          />
                        </div>

                        {/* Issue field */}
                        <div className="space-y-1.5">
                          <label className="text-zinc-600 text-xs font-bold" htmlFor="form-issue-input">현재 가장 큰 마케팅 고민거리 (한 줄) - 선택사항</label>
                          <textarea
                            id="form-issue-input"
                            rows={3}
                            placeholder="예: 인근에 경쟁매장이 새로 오픈하여 신규유입이 30% 토막났습니다. 단골 고객 재방문을 유치하고 싶어요."
                            value={formData.issue}
                            onChange={(e) => updateField("issue", e.target.value)}
                            className="w-full px-4 py-3.5 rounded-xl border border-zinc-200 focus:border-blue-600 focus:outline-hidden text-zinc-800 text-sm font-medium"
                          />
                        </div>

                        {/* Preferred action plan preference choice */}
                        <div className="space-y-2">
                          <span className="text-zinc-600 text-xs font-bold block">희망 서비스 플랜</span>
                          <div className="flex gap-4">
                            <label className="flex items-center gap-2 cursor-pointer text-xs sm:text-sm text-zinc-700">
                              <input 
                                type="radio" 
                                name="planPreference" 
                                checked={formData.planPreference === "SaaS"} 
                                onChange={() => updateField("planPreference", "SaaS")} 
                                className="text-blue-600 focus:ring-blue-500"
                              />
                              <span>무료 자동화 봇 (SaaS) 연동형</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer text-xs sm:text-sm text-zinc-700">
                              <input 
                                type="radio" 
                                name="planPreference" 
                                checked={formData.planPreference === "Agency"}
                                onChange={() => updateField("planPreference", "Agency")}
                                className="text-blue-600 focus:ring-blue-500"
                              />
                              <span>성과 비례식 1:1 대행 서비스</span>
                            </label>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Form Footer Action Controllers */}
                  <div className="flex items-center justify-between pt-6 border-t border-zinc-100">
                    <button
                      type="button"
                      id="form-back-nav-btn"
                      onClick={handleBack}
                      disabled={currentStep === 1}
                      className={`flex items-center gap-1 text-sm font-bold cursor-pointer ${
                        currentStep === 1 
                          ? "text-zinc-300 cursor-not-allowed select-none" 
                          : "text-zinc-600 hover:text-zinc-800"
                      }`}
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>이전 단계</span>
                    </button>

                    {currentStep < 3 ? (
                      <button
                        type="button"
                        id="form-next-nav-btn"
                        onClick={handleNext}
                        className="flex items-center gap-1 text-sm font-bold text-blue-600 hover:text-blue-700 cursor-pointer"
                      >
                        <span>다음 질문</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        id="form-submit-service-btn"
                        className="flex items-center gap-2 px-6 py-3.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm select-none active:scale-95 transition-all duration-200 cursor-pointer shadow-md shadow-blue-200"
                      >
                        <span>무료 상담 진단서 제출</span>
                        <Send className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                </form>
              </motion.div>
            ) : (
              // SUBMITTED SUCCESS BLOCK DIALOG (Custom highly stylized)
              <motion.div
                key="form-success-stage"
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="text-center py-10 space-y-6"
                id="form-success-container"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle className="w-10 h-10" />
                </div>

                <div className="space-y-2">
                  <span className="text-emerald-500 font-bold text-sm tracking-widest uppercase">SUBMIT COMPLETED</span>
                  <h3 className="font-extrabold text-2xl sm:text-3xl text-zinc-900 tracking-tight">
                    무료 분석 대기 신청이 접수되었습니다!
                  </h3>
                  <p className="text-zinc-500 text-sm max-w-lg mx-auto leading-relaxed">
                    대표자 파트너님(<span className="text-blue-600 font-semibold">{formData.phone.split(" / ")[1] || "사장님"}</span>)의 소중한 비즈니스 지표 대조 상담안이 접수되었습니다. <br />
                    작성해주신 업종(<span className="text-blue-600 font-semibold">{formData.industry || "기타"}</span>) 맞춤형 카카오 진단서를 24시간 이내에 자동화팀과 전문 마케터를 매칭하여 순차 전달해 드리겠습니다.
                  </p>
                </div>

                {/* Simulated Consultation Card Detail Review Summary */}
                <div className="bg-zinc-50 rounded-2xl p-5 max-w-sm mx-auto text-left border border-zinc-100 font-mono text-xs text-zinc-500 space-y-2">
                  <div className="flex justify-between"><span className="font-sans font-semibold text-zinc-600">진단 업종</span><span className="text-zinc-800 font-sans font-bold">{formData.industry}</span></div>
                  <div className="flex justify-between"><span className="font-sans font-semibold text-zinc-600">예산 구간</span><span className="text-zinc-800 font-sans font-bold">{formData.budget}</span></div>
                  <div className="flex justify-between"><span className="font-sans font-semibold text-zinc-600">연락처</span><span className="text-zinc-800 font-sans font-medium">{formData.phone}</span></div>
                  {formData.issue && <div className="border-t border-zinc-200/60 pt-2 text-2xs leading-relaxed text-zinc-400 font-sans"><span className="font-bold text-zinc-600">접수된 핵심 고민:</span> {formData.issue}</div>}
                </div>

                <div className="pt-4 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    id="success-dismiss-btn"
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData(DEFAULT_FORM_DATA);
                      setCurrentStep(1);
                      if (onClose) onClose();
                    }}
                    className="px-6 py-3 rounded-full bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs sm:text-sm transition-all duration-200 cursor-pointer"
                  >
                    확인 및 폼 닫기
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>
    </section>
  );
}
