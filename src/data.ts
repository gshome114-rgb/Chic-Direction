import { SuccessCase, PricingPlan, SimulationIndustry } from "./types";

export const SUCCESS_CASES: SuccessCase[] = [
  {
    id: 1,
    category: "F&B",
    storeName: "카페 모퉁이",
    location: "서울 마포구",
    challenge: "인근 경쟁 카페 급증으로 신규 고객 유입 정체 및 쿠폰 회수율 저조",
    solution: "방문 고객 대상 카카오 알림톡 자동화 발송 및 3일 이내 재방문 유도 타겟 마케팅",
    growth: "+145%",
    period: "적용 후 2개월 만에 매출 성장",
    chartData: [
      { month: "1월", sales: 1200 },
      { month: "2월", sales: 1150 },
      { month: "3월", sales: 2100 },
      { month: "4월", sales: 2940 }
    ]
  },
  {
    id: 2,
    category: "뷰티/헤어",
    storeName: "라벨르 헤어살롱",
    location: "경기 수원시",
    challenge: "예약 미이행(노쇼) 비율이 15%에 달해 예약 타임 테이블 손실 발생",
    solution: "예약 확정 및 전날 리마인드 자동 문자 연동 및 성과 기반 인스타그램 타겟 광고 대행",
    growth: "-92%",
    period: "노쇼율 극적 감소",
    chartData: [
      { month: "1월", noshow: 15.0 },
      { month: "2월", noshow: 12.0 },
      { month: "3월", noshow: 4.0 },
      { month: "4월", noshow: 1.2 }
    ]
  },
  {
    id: 3,
    category: "쇼핑몰",
    storeName: "오가닉 베이비",
    location: "온라인 스토어",
    challenge: "장바구니 이탈율이 78%에 달해 유료 광고 대비 실구매 전환 부족",
    solution: "장바구니 이탈 유저 대상 개인화 웹 푸시 자동화 및 첫 구매 혜택 자동 제시",
    growth: "+210%",
    period: "구매 전환율 성장",
    chartData: [
      { month: "1월", rate: 2.1 },
      { month: "2월", rate: 2.5 },
      { month: "3월", rate: 4.8 },
      { month: "4월", rate: 6.5 }
    ]
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: "무료 자동화 스타터 (SaaS)",
    tagline: "초기 비용 Zero, 고객 유입 비서 기능을 탑재한 자동화 툴봇",
    price: "0",
    period: "평생 무료",
    features: [
      "방문 고객 등록 & 실시간 연동 (카카오 알림톡 자동화)",
      "첫 가입 15% 즉시할인 쿠폰 발송 보드",
      "이탈 임계점 고객(30일 미방문) 자동 분석 리스트",
      "베이직 자동 발송 템플릿 3종 무료 제공",
      "기본 통계 분석 리포트 (매주 1회 발송)"
    ],
    recommended: false,
    ctaText: "1분 만에 무료로 시작하기",
    badge: "비용 0원",
    type: "SaaS"
  },
  {
    name: "성과 기반 1:1 밀착 대행 (Pro)",
    tagline: "전담 마케터가 매장을 실시간으로 밀착 케어하여 실매출을 올립니다",
    price: "성과 연동형",
    period: "월 성과(매출상승분) 수수료 10% 내외",
    features: [
      "SaaS 자동화 솔루션 모든 기능 무료 포함",
      "매장별 맞춤 인스타그램/네이버 플레이스 키워드 정밀 세팅",
      "로컬 타겟 카카오 채널 및 리마인드 메시지 전문 카피라이팅 대행",
      "주간 마케팅 성과 대시보드 및 1:1 실시간 밀착 피드백 제공",
      "노쇼 방지 연동 최적화 및 고객 가치 최대화 컨설팅",
      "신규 고객 유치 비용(CAC) 최적화 광고 캠페인 세팅"
    ],
    recommended: true,
    ctaText: "무료 상담 신청하고 시작하기",
    badge: "가장 많은 선택",
    type: "Agency"
  }
];

export const SIMULATION_INDUSTRIES: SimulationIndustry[] = [
  {
    id: "fb",
    name: "F&B (카페 / 음식점)",
    emoji: "☕",
    expectedResult: "신규 방문 1.5배 증가 & 이탈률 28% 감소",
    steps: [
      {
        title: "고객 입장 및 간편 등록",
        description: "테이블의 NFC/QR 혹은 카운터 대기 등록으로 3초 만에 단골 카카오톡 연동",
        delay: 0,
        icon: "QrCode"
      },
      {
        title: "즉시 혜택 웰컴 알림톡",
        description: "등록과 동시에 '첫 방문 환영 시그니처 디저트쿠폰' 자동 발송 완료!",
        delay: 1.5,
        icon: "MessageSquareText"
      },
      {
        title: "이탈 방지 리마인드",
        description: "첫 방문 후 5일 동안 재방문이 없을 시 '주중 아메리카노 업그레이드' 깜짝 알림톡 발송",
        delay: 3.0,
        icon: "BellRing"
      },
      {
        title: "재방문 및 매출 충성도 UP",
        description: "쿠폰 사용 및 재방문율이 급격히 상승하며 단골 고객층으로 완벽 정착",
        delay: 4.5,
        icon: "TrendingUp"
      }
    ]
  },
  {
    id: "beauty",
    name: "뷰티 / 헤어 / 샵",
    emoji: "💅",
    expectedResult: "노쇼율 1% 미만 하락 & 단골 재방문 주기 12일 단축",
    steps: [
      {
        title: "스마트 예약 확정 알림",
        description: "예약 완료 즉시 찾아오시는 길 안내 및 주의사항이 연동된 카카오톡 알림 발송",
        delay: 0,
        icon: "CalendarCheck"
      },
      {
        title: "전날 노쇼 방지 리마인드",
        description: "시술 하루 전날 노쇼 예방을 위한 상세 안내 및 원터치 시간변경/취소 링크 전송",
        delay: 1.5,
        icon: "Clock"
      },
      {
        title: "시술 맞춤형 관리 가이드",
        description: "시술 3일 후 홈케어 방법과 담당 디자이너 피드백 요청 알림 발송",
        delay: 3.0,
        icon: "Smile"
      },
      {
        title: "정기 재방문 예약 유도",
        description: "시술 4주 후 염색/영양 등 주기 리마인드와 재방문 전용 할인 혜택으로 자동 락인!",
        delay: 4.5,
        icon: "Sparkles"
      }
    ]
  },
  {
    id: "mall",
    name: "쇼핑몰 / 이커머스",
    emoji: "🛍️",
    expectedResult: "장바구니 전환 210% 급등 & 잔존 유저 활성율 UP",
    steps: [
      {
        title: "장바구니 이탈 감지",
        description: "고객이 제품을 장바구니에 담은 채 구매하지 않고 이탈한 순간을 정밀 추적",
        delay: 0,
        icon: "ShoppingCart"
      },
      {
        title: "실시간 초개인화 푸시 알림",
        description: "이탈 10분 후, 고민하던 상품의 실시간 재고 혜택을 SMS/웹 푸시로 세련되게 제안",
        delay: 1.5,
        icon: "Send"
      },
      {
        title: "한정 혜택 마감 리마인드",
        description: "혜택 종료 2시간 전, 마지막 찬스 및 추가 무료 배송 태그를 적용해 리액션 유도",
        delay: 3.0,
        icon: "Zap"
      },
      {
        title: "즉각적인 구매 전환 완료",
        description: "마찰이 없는 매끄러운 원클릭 결제로 이어져 결제 전환율이 폭발적으로 증대",
        delay: 4.5,
        icon: "CheckCircle"
      }
    ]
  }
];
