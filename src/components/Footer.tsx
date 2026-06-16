import React from "react";
import { Sparkles, HelpCircle, PhoneCall, FileText, CheckCircle2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-zinc-50 border-t border-zinc-100 py-16 text-zinc-600 font-sans" id="applet-footer">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top footer row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-zinc-200/60">
          
          {/* Identity column */}
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-2" id="footer-logo">
              <div className="p-1.5 bg-blue-50 text-blue-600 rounded-lg">
                <Sparkles className="w-4 h-4 text-blue-600" />
              </div>
              <span className="font-bold text-zinc-900 tracking-tight">시크 디렉션 Chic Direction</span>
            </div>
            
            <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed max-w-sm">
              우리는 테크놀로지와 1:1 휴먼 케어의 결합을 통해 소상공인 마케팅의 기준을 재정의합니다.
              초기 구축 고정비 없이 가장 안정적인 단골 밀착 성장을 시작해 보세요.
            </p>
          </div>

          {/* Quick info column */}
          <div className="space-y-3">
            <h4 className="text-zinc-900 font-bold text-sm tracking-tight">고객 상담 정보</h4>
            <div className="space-y-2 text-xs sm:text-sm text-zinc-500">
              <p className="flex items-center gap-1.5">
                <PhoneCall className="w-3.5 h-3.5 text-zinc-400" />
                <span>평일 10:00 ~ 18:30 (주말 휴무)</span>
              </p>
              <p className="flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5 text-zinc-400" />
                <span>카카오 알림톡 상시 기술 지원 채널 운영</span>
              </p>
            </div>
          </div>

          {/* Guarantee check items column */}
          <div className="space-y-3">
            <h4 className="text-zinc-900 font-bold text-sm tracking-tight">솔루션 신뢰 선언</h4>
            <div className="space-y-2 text-xs text-zinc-500">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>성과 보증 수수료 안심 환불 책임제</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>소상공인 개인정보 보안 완벽 대비</span>
              </span>
            </div>
          </div>

        </div>

        {/* Bottom row copyrights and credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Company details */}
          <div className="text-2xs sm:text-xs text-zinc-400 space-y-1">
            <p>시크 디렉션(Chic Direction) | 대표자: 이나운 | 서울 사업장 지원 센터</p>
            <p>고객 문의 대응: help@chicdirection.co.kr | 제휴 상담 연계 가능</p>
          </div>

          {/* Beautifully stylized placement credits strictly following guidelines */}
          <div className="text-center sm:text-right">
            <p className="font-mono text-xs text-zinc-400 tracking-wider">
              © 2024 Chic Direction. Designed & Developed by 이나운. All rights reserved.
            </p>
          </div>

        </div>

      </div>
    </footer>
  );
}
