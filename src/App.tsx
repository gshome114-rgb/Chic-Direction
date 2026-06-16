import React, { useState } from "react";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import CoreStrengths from "./components/CoreStrengths";
import Simulation from "./components/Simulation";
import Pricing from "./components/Pricing";
import SuccessStories from "./components/SuccessStories";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import { Sparkles, CalendarDays, ArrowRight, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("home");
  const [selectedPlanType, setSelectedPlanType] = useState<string>("Agency");

  // Directly navigate to free diagnostic form with plan selection
  const handleOpenConsultForm = () => {
    setActiveTab("contact");
  };

  const handlePlanSelect = (planType: string) => {
    setSelectedPlanType(planType);
    setActiveTab("contact");
    
    // Smooth scroll down to contact section
    const contactSection = document.getElementById("service-contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900 selection:bg-blue-100 selection:text-blue-900 font-sans flex flex-col justify-between" id="applet-root-layout">
      
      {/* Dynamic Glassmorphism Nav Header */}
      <Navigation 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onOpenConsultForm={handleOpenConsultForm} 
      />

      {/* Main Single Page Tab Layout Engine */}
      <main className="flex-grow pt-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
          >
            {activeTab === "home" && (
              <div id="tab-home-view">
                {/* Hero Section */}
                <Hero 
                  onActionClick={setActiveTab} 
                  onOpenConsultForm={handleOpenConsultForm} 
                />

                {/* Core Strengths Block */}
                <CoreStrengths />

                {/* Quick Interactive Statistics Banner */}
                <section className="py-12 bg-white flex items-center justify-center">
                  <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="inline-flex flex-wrap items-center justify-center gap-x-12 gap-y-6 bg-zinc-50 border border-zinc-100 px-8 py-6 rounded-3xl shadow-xs">
                      <div>
                        <span className="text-zinc-500 text-xs font-semibold">누적 연동 소상공인</span>
                        <h4 className="text-zinc-900 text-2xl font-extrabold tracking-tight mt-1">4,390+ 개소</h4>
                      </div>
                      <div className="hidden sm:block h-8 w-px bg-zinc-200" />
                      <div>
                        <span className="text-zinc-500 text-xs font-semibold">평균 재방문 상승 비율</span>
                        <h4 className="text-blue-600 text-2xl font-extrabold tracking-tight mt-1">+145% 증가</h4>
                      </div>
                      <div className="hidden sm:block h-8 w-px bg-zinc-200" />
                      <div>
                        <span className="text-zinc-500 text-xs font-semibold">상담 대응 오차율</span>
                        <h4 className="text-emerald-500 text-2xl font-extrabold tracking-tight mt-1">0.01% 이하</h4>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            )}

            {activeTab === "service" && (
              <div id="tab-service-view">
                {/* Interactive Simulation demo sandbox */}
                <Simulation />

                {/* Clear detailed pricing compared cards */}
                <Pricing onPlanSelect={handlePlanSelect} />
              </div>
            )}

            {activeTab === "portfolio" && (
              <div id="tab-portfolio-view">
                {/* Real-world charts analytics success statistics */}
                <SuccessStories />
              </div>
            )}

            {activeTab === "contact" && (
              <div id="tab-contact-view" className="pt-8">
                {/* Interactive multi stage consulting sheet */}
                <ContactForm 
                  initialPlanType={selectedPlanType} 
                  onClose={() => setActiveTab("home")} 
                />
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Styled Trust Footer */}
      <Footer />

    </div>
  );
}
