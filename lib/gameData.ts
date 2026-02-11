import type { FinancialScenario, PlayerProfile, Stock, MarketplaceItem, Achievement, NewsArticle } from '@/types/game';

export const JOBS = [
  'Tech', 'Finance', 'Healthcare', 'Education', 'Retail', 'Entrepreneurship'
];

export const FINANCIAL_GOALS = [
  'Save $100K', 'Buy a house', 'Start a business', 'Retire early', 'Build wealth'
];

export const HOUSE_TYPES = [
  'Studio apartment', '1-bedroom', 'House with garden', 'Luxury penthouse', 'None'
];

export const RISK_TOLERANCES = ['Conservative', 'Moderate', 'Aggressive'] as const;

export function generateDailyScenario(day: number, profile: PlayerProfile | null): FinancialScenario {
  const scenarios: FinancialScenario[] = [
    {
      id: `scenario-${day}-1`,
      day,
      title: 'Overtime Opportunity',
      description: 'Your boss offers you overtime work for +$50, but it requires staying 3 extra hours. This will reduce your happiness but increase your wealth.',
      options: [
        {
          id: 'accept',
          text: 'Accept the overtime',
          wealthChange: 50,
          happinessChange: -5,
          knowledgeChange: 0,
        },
        {
          id: 'decline',
          text: 'Decline and go home',
          wealthChange: 0,
          happinessChange: 5,
          knowledgeChange: 0,
        },
        {
          id: 'negotiate',
          text: 'Negotiate: $100 bonus + day off next week',
          wealthChange: 100,
          happinessChange: 10,
          knowledgeChange: 5,
        },
      ],
      completed: false,
    },
    {
      id: `scenario-${day}-2`,
      day,
      title: 'Stock Market Dip',
      description: 'The stock market has dropped 10% today. Your portfolio is down. What do you do?',
      options: [
        {
          id: 'panic-sell',
          text: 'Panic sell everything',
          wealthChange: -200,
          happinessChange: -10,
          knowledgeChange: -5,
        },
        {
          id: 'hold',
          text: 'Hold your position',
          wealthChange: 0,
          happinessChange: -5,
          knowledgeChange: 5,
        },
        {
          id: 'buy-more',
          text: 'Buy more (buy the dip)',
          wealthChange: -500,
          happinessChange: -5,
          knowledgeChange: 10,
        },
      ],
      completed: false,
    },
    {
      id: `scenario-${day}-3`,
      day,
      title: 'Friend Needs a Loan',
      description: 'A close friend asks to borrow $500. They promise to pay it back in a month.',
      options: [
        {
          id: 'lend',
          text: 'Lend the money',
          wealthChange: -500,
          happinessChange: 5,
          knowledgeChange: 0,
        },
        {
          id: 'decline',
          text: 'Politely decline',
          wealthChange: 0,
          happinessChange: -2,
          knowledgeChange: 0,
        },
        {
          id: 'partial',
          text: 'Lend $250 instead',
          wealthChange: -250,
          happinessChange: 3,
          knowledgeChange: 2,
        },
      ],
      completed: false,
    },
    {
      id: `scenario-${day}-4`,
      day,
      title: 'Unexpected Medical Expense',
      description: 'You have an unexpected $800 medical expense. How do you handle it?',
      options: [
        {
          id: 'pay-full',
          text: 'Pay in full now',
          wealthChange: -800,
          happinessChange: -5,
          knowledgeChange: 0,
        },
        {
          id: 'payment-plan',
          text: 'Negotiate a payment plan',
          wealthChange: -200,
          happinessChange: 0,
          knowledgeChange: 5,
        },
        {
          id: 'insurance',
          text: 'Check insurance coverage first',
          wealthChange: -400,
          happinessChange: 5,
          knowledgeChange: 10,
        },
      ],
      completed: false,
    },
    {
      id: `scenario-${day}-5`,
      day,
      title: 'Investment Opportunity',
      description: 'A colleague offers you a chance to invest $1,000 in their startup. High risk, high reward.',
      options: [
        {
          id: 'invest',
          text: 'Invest $1,000',
          wealthChange: -1000,
          happinessChange: 5,
          knowledgeChange: 5,
        },
        {
          id: 'decline',
          text: 'Decline the offer',
          wealthChange: 0,
          happinessChange: 0,
          knowledgeChange: 0,
        },
        {
          id: 'research',
          text: 'Research first, then decide',
          wealthChange: -500,
          happinessChange: 2,
          knowledgeChange: 15,
        },
      ],
      completed: false,
    },
    {
      id: `scenario-${day}-6`,
      day,
      title: 'Salary Negotiation',
      description: 'You have a performance review coming up. Your boss hints at a possible raise.',
      options: [
        {
          id: 'ask-raise',
          text: 'Ask for a 10% raise',
          wealthChange: 0,
          happinessChange: 5,
          knowledgeChange: 5,
        },
        {
          id: 'wait',
          text: 'Wait and see what they offer',
          wealthChange: 0,
          happinessChange: 0,
          knowledgeChange: 0,
        },
        {
          id: 'negotiate',
          text: 'Negotiate: 15% raise + benefits',
          wealthChange: 0,
          happinessChange: 10,
          knowledgeChange: 10,
        },
      ],
      completed: false,
    },
    {
      id: `scenario-${day}-7`,
      day,
      title: 'Emergency Fund Decision',
      description: 'You have $2,000 saved. Should you invest it or keep it as emergency savings?',
      options: [
        {
          id: 'invest',
          text: 'Invest in stocks',
          wealthChange: 0,
          happinessChange: 3,
          knowledgeChange: 5,
        },
        {
          id: 'savings',
          text: 'Keep in savings account',
          wealthChange: 0,
          happinessChange: 5,
          knowledgeChange: 2,
        },
        {
          id: 'split',
          text: 'Split: $1,000 each',
          wealthChange: 0,
          happinessChange: 4,
          knowledgeChange: 8,
        },
      ],
      completed: false,
    },
  ];
  
  return scenarios[day % scenarios.length];
}

function generatePriceHistory(basePrice: number, days: number = 30): number[] {
  const history: number[] = [];
  let currentPrice = basePrice;
  
  for (let i = 0; i < days; i++) {
    // Random walk with slight upward bias
    const change = (Math.random() - 0.45) * 0.05; // -5% to +5% daily change
    currentPrice = Math.max(1, currentPrice * (1 + change));
    history.push(currentPrice);
  }
  
  return history;
}

export function generateStocks(): Stock[] {
  const stocks = [
    { id: 'tech-corp', name: 'Tech Corp', symbol: 'TECH', basePrice: 100 },
    { id: 'finance-bank', name: 'Finance Bank', symbol: 'FNBK', basePrice: 75 },
    { id: 'health-med', name: 'Health Med', symbol: 'HLTH', basePrice: 120 },
    { id: 'retail-store', name: 'Retail Store', symbol: 'RTL', basePrice: 50 },
    { id: 'energy-power', name: 'Energy Power', symbol: 'ENRG', basePrice: 90 },
    { id: 'growth-stock', name: 'Growth Stock', symbol: 'GRW', basePrice: 200 },
    { id: 'dividend-king', name: 'Dividend King', symbol: 'DIV', basePrice: 60 },
    { id: 'startup-ventures', name: 'Startup Ventures', symbol: 'STV', basePrice: 30 },
  ];
  
  return stocks.map(stock => {
    const priceHistory = generatePriceHistory(stock.basePrice);
    const currentPrice = priceHistory[priceHistory.length - 1];
    const previousPrice = priceHistory[priceHistory.length - 2] || currentPrice;
    const change = currentPrice - previousPrice;
    const changePercent = (change / previousPrice) * 100;
    const high = Math.max(...priceHistory.slice(-5));
    const low = Math.min(...priceHistory.slice(-5));
    const volume = Math.floor(Math.random() * 1000000) + 100000;
    
    return {
      id: stock.id,
      name: stock.name,
      symbol: stock.symbol,
      price: currentPrice,
      change,
      changePercent,
      volume,
      high,
      low,
      open: previousPrice,
      priceHistory: priceHistory.slice(-30), // Keep last 30 days
    };
  });
}

export function generateDailyNews(day: number): NewsArticle {
  const newsArticles: NewsArticle[] = [
    {
      id: `news-${day}-1`,
      day,
      headline: 'Tech Corp Announces Breakthrough AI Technology',
      content: 'Tech Corp revealed its latest artificial intelligence platform, sending shockwaves through the technology sector. Analysts predict this could revolutionize the industry and significantly boost the company\'s market position.',
      category: 'tech',
      stockImpact: [
        { stockId: 'tech-corp', impactPercent: 8 + Math.random() * 7 }, // +8% to +15%
      ],
    },
    {
      id: `news-${day}-2`,
      day,
      headline: 'Finance Bank Reports Record Quarterly Earnings',
      content: 'Finance Bank exceeded expectations with its quarterly earnings report, showing strong growth in both consumer and commercial banking segments. The bank announced plans to increase dividends.',
      category: 'finance',
      stockImpact: [
        { stockId: 'finance-bank', impactPercent: 5 + Math.random() * 5 }, // +5% to +10%
      ],
    },
    {
      id: `news-${day}-3`,
      day,
      headline: 'Health Med Receives FDA Approval for New Drug',
      content: 'Health Med received FDA approval for its groundbreaking treatment, marking a significant milestone. The approval is expected to drive substantial revenue growth in the coming quarters.',
      category: 'healthcare',
      stockImpact: [
        { stockId: 'health-med', impactPercent: 12 + Math.random() * 8 }, // +12% to +20%
      ],
    },
    {
      id: `news-${day}-4`,
      day,
      headline: 'Retail Store Faces Supply Chain Disruptions',
      content: 'Retail Store announced significant supply chain challenges that may impact holiday sales. The company warned of potential inventory shortages and increased costs.',
      category: 'retail',
      stockImpact: [
        { stockId: 'retail-store', impactPercent: -6 - Math.random() * 4 }, // -6% to -10%
      ],
    },
    {
      id: `news-${day}-5`,
      day,
      headline: 'Energy Power Announces Major Oil Discovery',
      content: 'Energy Power made headlines with the discovery of a major oil reserve. The find is expected to significantly boost the company\'s production capacity and profitability.',
      category: 'energy',
      stockImpact: [
        { stockId: 'energy-power', impactPercent: 10 + Math.random() * 10 }, // +10% to +20%
      ],
    },
    {
      id: `news-${day}-6`,
      day,
      headline: 'Market Volatility Hits Growth Stocks',
      content: 'Investors are pulling back from high-growth stocks amid concerns about market conditions. Growth stocks are experiencing significant sell-offs across the board.',
      category: 'market',
      stockImpact: [
        { stockId: 'growth-stock', impactPercent: -8 - Math.random() * 7 }, // -8% to -15%
      ],
    },
    {
      id: `news-${day}-7`,
      day,
      headline: 'Dividend King Increases Payout for 25th Consecutive Year',
      content: 'Dividend King announced another dividend increase, maintaining its impressive streak. The company\'s consistent performance makes it a favorite among income-focused investors.',
      category: 'finance',
      stockImpact: [
        { stockId: 'dividend-king', impactPercent: 3 + Math.random() * 4 }, // +3% to +7%
      ],
    },
    {
      id: `news-${day}-8`,
      day,
      headline: 'Startup Ventures Portfolio Company Goes Public',
      content: 'One of Startup Ventures\' portfolio companies successfully went public, generating significant returns for the venture capital firm. This success boosts confidence in the firm\'s investment strategy.',
      category: 'tech',
      stockImpact: [
        { stockId: 'startup-ventures', impactPercent: 15 + Math.random() * 10 }, // +15% to +25%
      ],
    },
    {
      id: `news-${day}-9`,
      day,
      headline: 'Tech Sector Faces Regulatory Scrutiny',
      content: 'Government regulators announced increased oversight of the technology sector, raising concerns about potential restrictions and compliance costs for tech companies.',
      category: 'tech',
      stockImpact: [
        { stockId: 'tech-corp', impactPercent: -5 - Math.random() * 5 }, // -5% to -10%
      ],
    },
    {
      id: `news-${day}-10`,
      day,
      headline: 'Healthcare Sector Sees Strong Demand',
      content: 'The healthcare sector is experiencing unprecedented demand, driven by demographic trends and increased health awareness. Healthcare companies are reporting strong growth.',
      category: 'healthcare',
      stockImpact: [
        { stockId: 'health-med', impactPercent: 4 + Math.random() * 4 }, // +4% to +8%
      ],
    },
    {
      id: `news-${day}-11`,
      day,
      headline: 'Retail Sector Benefits from Consumer Spending Surge',
      content: 'Consumer spending reached new highs, with retail companies reporting strong sales figures. The retail sector is experiencing a boom as consumers return to in-store shopping.',
      category: 'retail',
      stockImpact: [
        { stockId: 'retail-store', impactPercent: 6 + Math.random() * 4 }, // +6% to +10%
      ],
    },
    {
      id: `news-${day}-12`,
      day,
      headline: 'Energy Prices Surge on Global Supply Concerns',
      content: 'Global energy prices are rising due to supply chain disruptions and geopolitical tensions. Energy companies are seeing increased profitability as prices climb.',
      category: 'energy',
      stockImpact: [
        { stockId: 'energy-power', impactPercent: 7 + Math.random() * 6 }, // +7% to +13%
      ],
    },
  ];
  
  return newsArticles[day % newsArticles.length];
}

export function generateMarketplaceItems(): MarketplaceItem[] {
  return [
    {
      id: 'studio-apt',
      name: 'Studio Apartment',
      category: 'housing',
      price: 5000,
      happinessBoost: 2,
      description: 'A cozy studio apartment. +2% happiness.',
      owned: false,
    },
    {
      id: 'one-bedroom',
      name: '1-Bedroom Apartment',
      category: 'housing',
      price: 15000,
      happinessBoost: 5,
      description: 'A comfortable 1-bedroom apartment. +5% happiness.',
      owned: false,
    },
    {
      id: 'house-garden',
      name: 'House with Garden',
      category: 'housing',
      price: 50000,
      happinessBoost: 10,
      description: 'A beautiful house with a garden. +10% happiness.',
      owned: false,
    },
    {
      id: 'luxury-penthouse',
      name: 'Luxury Penthouse',
      category: 'housing',
      price: 200000,
      happinessBoost: 20,
      description: 'An extravagant luxury penthouse. +20% happiness.',
      owned: false,
    },
    {
      id: 'basic-car',
      name: 'Basic Car',
      category: 'car',
      price: 10000,
      happinessBoost: 3,
      description: 'A reliable basic car. +3% happiness.',
      owned: false,
    },
    {
      id: 'luxury-car',
      name: 'Luxury Car',
      category: 'car',
      price: 50000,
      happinessBoost: 8,
      description: 'A premium luxury car. +8% happiness.',
      owned: false,
    },
    {
      id: 'designer-clothes',
      name: 'Designer Clothes',
      category: 'fashion',
      price: 500,
      happinessBoost: 1,
      description: 'Stylish designer clothing. +1% happiness.',
      owned: false,
    },
    {
      id: 'vacation',
      name: 'Vacation Package',
      category: 'experience',
      price: 2000,
      happinessBoost: 10,
      description: 'A relaxing vacation. +10% happiness (temporary).',
      owned: false,
    },
    {
      id: 'dinner',
      name: 'Fine Dining Experience',
      category: 'experience',
      price: 200,
      happinessBoost: 3,
      description: 'An exquisite dining experience. +3% happiness.',
      owned: false,
    },
  ];
}

export function generateAchievements(): Achievement[] {
  return [
    {
      id: 'first-million',
      name: 'First Million',
      description: 'Reach $1,000,000 in wealth',
      unlocked: false,
    },
    {
      id: 'knowledge-master',
      name: 'Knowledge Master',
      description: 'Reach 100% knowledge',
      unlocked: false,
    },
    {
      id: 'speedrunner',
      name: 'Speedrunner',
      description: 'Reach $100K by Day 50',
      unlocked: false,
    },
    {
      id: 'balanced-life',
      name: 'Balanced Life',
      description: 'Maintain all stats above 70% with $50K+ wealth',
      unlocked: false,
    },
    {
      id: 'stock-guru',
      name: 'Stock Guru',
      description: 'Double your initial stock investment',
      unlocked: false,
    },
    {
      id: 'philanthropist',
      name: 'Philanthropist',
      description: 'Loan $500+ to friends (future feature)',
      unlocked: false,
    },
  ];
}
