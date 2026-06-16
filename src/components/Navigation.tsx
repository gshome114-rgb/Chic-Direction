import React from "react";
import { Sparkles, MessageSquare } from "lucide-react";
import { motion } from "motion/react";

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenConsultForm: () => void;
}

export default function Navigation({ activeTab, setActiveTab, onOpenConsultForm }: NavigationProps) {
  const menuItems = [
    { id: "home", label: "홈" },
    { id: "service", label: "서비스 소개" },
    { id: "portfolio", label: "성공 사례" },
    { id: "contact", label: "무료 상담" }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/70 border-b border-zinc-100 transition-all duration-300">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div 
            onClick={() => setActiveTab("home")}
            className="flex items-center gap-2 cursor-pointer group"
            id="nav-logo-container"
          >
            <div className="p-1.5 bg-blue-50 text-blue-600 rounded-lg group-hover:bg-blue-100 transition-colors duration-200">
              <Sparkles className="w-5 h-5 text-blue-600" strokeWidth={2} />
            </div>
            <span className="font-bold text-lg tracking-tight text-zinc-900 group-hover:text-blue-600 transition-colors duration-200">
              시크 디렉션 <span className="text-blue-600 font-medium text-sm ml-0.5">Chic Direction</span>
            </span>
          </div>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden md:flex items-center space-x-1" id="nav-desktop-tabs">
            {menuItems.map((item) => (
              <button
                key={item.id}
                id={`nav-tab-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                  activeTab === item.id 
                    ? "text-blue-600" 
                    : "text-zinc-600 hover:text-zinc-950"
                }`}
              >
                {activeTab === item.id && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    className="absolute inset-0 bg-blue-50/70 rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {item.label}
              </button>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="flex items-center gap-2" id="nav-cta-container">
            <button
              id="header-cta-btn"
              onClick={onOpenConsultForm}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-blue-600 text-white text-xs sm:text-sm font-semibold hover:bg-blue-700 active:scale-95 transition-all duration-200 shadow-sm shadow-blue-200 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>1분 무료 진단</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
