export interface ChartDataItem {
  month: string;
  sales?: number;
  noshow?: number;
  rate?: number;
}

export interface SuccessCase {
  id: number;
  category: "F&B" | "뷰티/헤어" | "쇼핑몰" | "일반 서비스";
  storeName: string;
  location: string;
  challenge: string;
  solution: string;
  growth: string;
  period: string;
  chartData: ChartDataItem[];
}

export interface PricingPlan {
  name: string;
  tagline: string;
  price: string;
  period: string;
  features: string[];
  recommended: boolean;
  ctaText: string;
  badge?: string;
  type: "SaaS" | "Agency";
}

export interface SimulationIndustry {
  id: string;
  name: string;
  emoji: string;
  steps: {
    title: string;
    description: string;
    delay: number;
    icon: string;
  }[];
  expectedResult: string;
}
