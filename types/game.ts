export interface PlayerStats {
  wealth: number;
  happiness: number;
  knowledge: number;
}

export interface PlayerProfile {
  job: string;
  financialGoal: string;
  houseType: string;
  riskTolerance: 'Conservative' | 'Moderate' | 'Aggressive';
}

export interface Stock {
  id: string;
  name: string;
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  high: number;
  low: number;
  open: number;
  priceHistory: number[];
}

export interface Portfolio {
  [stockId: string]: {
    shares: number;
    avgPrice: number;
  };
}

export interface FinancialScenario {
  id: string;
  day: number;
  title: string;
  description: string;
  options: ScenarioOption[];
  completed: boolean;
  resultMessage?: string;
  resultWealthChange?: number;
  resultHappinessChange?: number;
  resultKnowledgeChange?: number;
}

export interface ScenarioOption {
  id: string;
  text: string;
  wealthChange: number;
  happinessChange: number;
  knowledgeChange: number;
  description?: string;
}

// ── Learning Path (Duolingo-style) ──

export interface LessonQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // index into options
  explanation: string;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'basics' | 'investing' | 'banking' | 'tax' | 'advanced';
  questions: LessonQuestion[];
  knowledgeReward: number;
  wealthReward: number;
  happinessReward: number;
  completed: boolean;
  stars: number; // 0-3 based on accuracy
  unlocked: boolean;
  order: number; // position in the path
}

export interface MarketplaceItem {
  id: string;
  name: string;
  category: 'housing' | 'car' | 'fashion' | 'experience' | 'collectible';
  price: number;
  happinessBoost: number;
  description: string;
  owned: boolean;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  unlocked: boolean;
  unlockedAt?: number;
}

export interface BankAccount {
  savings: number;
  dailyInterest: number;
  loans: Loan[];
}

export interface Loan {
  id: string;
  amount: number;
  interestRate: number;
  takenAt: number;
  daysRemaining: number;
}

export interface LongTermInvestment {
  id: string;
  dayStarted: number;
  dayResolves: number;
  type: string;
  amount: number;
  description: string;
  resolved: boolean;
}

export interface NewsArticle {
  id: string;
  day: number;
  headline: string;
  content: string;
  category: 'tech' | 'finance' | 'healthcare' | 'retail' | 'energy' | 'general' | 'market';
  stockImpact?: {
    stockId: string;
    impactPercent: number;
  }[];
  industryImpact?: {
    category: string;
    impactPercent: number;
  }[];
}

export interface GameState {
  stats: PlayerStats;
  profile: PlayerProfile | null;
  currentDay: number;
  startDate: string;
  lastScenarioDay: number;
  portfolio: Portfolio;
  stocks: Stock[];
  bankAccount: BankAccount;
  marketplaceItems: MarketplaceItem[];
  lessons: Lesson[];
  achievements: Achievement[];
  todayScenario: FinancialScenario | null;
  longTermInvestments: LongTermInvestment[];
  todayNews: NewsArticle | null;
  lowHappinessDays: number;
  initialized: boolean;
}
