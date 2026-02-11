import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { GameState, PlayerProfile, PlayerStats, Stock, FinancialScenario, Portfolio, BankAccount, MarketplaceItem, Lesson, Achievement, Loan, LongTermInvestment, NewsArticle } from '@/types/game';
import { generateDailyScenario, generateStocks, generateMarketplaceItems, generateAchievements, generateDailyNews } from '@/lib/gameData';
import { generateLessons } from '@/lib/lessons';

interface GameStore extends GameState {
  initializeGame: (profile: PlayerProfile) => void;
  updateStats: (changes: Partial<PlayerStats>) => void;
  completeScenario: (optionId: string) => { wealthChange: number; happinessChange: number; knowledgeChange: number; message: string } | null;
  buyStock: (stockId: string, shares: number) => void;
  sellStock: (stockId: string, shares: number) => void;
  updateStockPrices: () => void;
  completeLesson: (lessonId: string, stars: number) => void;
  purchaseItem: (itemId: string) => void;
  depositSavings: (amount: number) => void;
  withdrawSavings: (amount: number) => void;
  takeLoan: (amount: number) => void;
  processDailyReset: () => void;
  nextDay: () => void;
  checkAchievements: () => void;
  resetGame: () => void;
}

const getInitialStats = (profile: PlayerProfile | null): PlayerStats => {
  if (!profile) return { wealth: 5000, happiness: 60, knowledge: 40 };
  const jobWealth: Record<string, number> = {
    Tech: 8000, Finance: 10000, Healthcare: 7000,
    Education: 5000, Retail: 3000, Entrepreneurship: 2000,
  };
  return { wealth: jobWealth[profile.job] || 5000, happiness: 60, knowledge: 40 };
};

const initialStocks = generateStocks();
const initialMarketplace = generateMarketplaceItems();
const initialLessons = generateLessons();
const initialAchievements = generateAchievements();

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      // ── Initial state ──
      stats: { wealth: 5000, happiness: 60, knowledge: 40 },
      profile: null,
      currentDay: 1,
      startDate: new Date().toISOString(),
      lastScenarioDay: 0,
      portfolio: {},
      stocks: initialStocks,
      bankAccount: { savings: 0, dailyInterest: 0, loans: [] },
      marketplaceItems: initialMarketplace,
      lessons: initialLessons,
      achievements: initialAchievements,
      todayScenario: null,
      longTermInvestments: [],
      todayNews: null,
      lowHappinessDays: 0,
      initialized: false,

      // ── Initialize ──
      initializeGame: (profile) => {
        const stats = getInitialStats(profile);
        const scenario = generateDailyScenario(1, profile);
        const news = generateDailyNews(1);
        set({
          profile, stats, initialized: true,
          todayScenario: scenario, todayNews: news,
          startDate: new Date().toISOString(),
        });
      },

      // ── Stats ──
      updateStats: (changes) => {
        set((state) => ({
          stats: {
            ...state.stats,
            ...changes,
            wealth: Math.max(0, state.stats.wealth + (changes.wealth || 0)),
            happiness: Math.max(0, Math.min(100, state.stats.happiness + (changes.happiness || 0))),
            knowledge: Math.max(0, Math.min(100, state.stats.knowledge + (changes.knowledge || 0))),
          },
        }));
        get().checkAchievements();
      },

      // ── Scenario ──
      completeScenario: (optionId) => {
        const state = get();
        if (!state.todayScenario) return null;
        const option = state.todayScenario.options.find(opt => opt.id === optionId);
        if (!option) return null;

        let actualWealthChange = option.wealthChange;
        let actualHappinessChange = option.happinessChange;
        let actualKnowledgeChange = option.knowledgeChange;
        let resultMessage = '';

        if (state.todayScenario.title === 'Stock Market Dip') {
          if (optionId === 'panic-sell') {
            actualWealthChange = -200 - Math.random() * 100;
            resultMessage = 'The market recovered shortly after. You lost money by selling at the bottom.';
          } else if (optionId === 'hold') {
            if (Math.random() > 0.3) {
              actualWealthChange = 150 + Math.random() * 200;
              resultMessage = 'The market recovered! Your patience paid off.';
            } else {
              actualWealthChange = -100 - Math.random() * 150;
              resultMessage = 'The market continued to drop.';
            }
          } else if (optionId === 'buy-more') {
            if (Math.random() > 0.4) {
              actualWealthChange = 300 + Math.random() * 400;
              resultMessage = 'You bought at the perfect time! The market rebounded strongly.';
            } else {
              actualWealthChange = -600 - Math.random() * 200;
              resultMessage = 'The market continued falling. Your investment lost significant value.';
            }
          }
        } else if (state.todayScenario.title === 'Investment Opportunity') {
          if (optionId === 'invest') {
            const investment: LongTermInvestment = {
              id: `investment-${Date.now()}`, dayStarted: state.currentDay,
              dayResolves: state.currentDay + 10, type: 'startup',
              amount: 1000, description: 'Startup investment ($1,000)', resolved: false,
            };
            actualWealthChange = -1000;
            resultMessage = 'You invested $1,000. Check back in 10 days!';
            set({ longTermInvestments: [...state.longTermInvestments, investment] });
          } else if (optionId === 'research') {
            const investment: LongTermInvestment = {
              id: `investment-${Date.now()}`, dayStarted: state.currentDay,
              dayResolves: state.currentDay + 7, type: 'researched-startup',
              amount: 500, description: 'Researched startup ($500)', resolved: false,
            };
            actualWealthChange = -500;
            resultMessage = 'After researching, you invested $500. Check back in 7 days.';
            set({ longTermInvestments: [...state.longTermInvestments, investment] });
          }
        } else if (state.todayScenario.title === 'Overtime Opportunity') {
          if (optionId === 'accept') {
            if (Math.random() > 0.7) {
              actualWealthChange = 50 + Math.random() * 30;
              resultMessage = 'Your boss was impressed and gave you a bonus!';
            } else {
              resultMessage = 'You worked the overtime and earned your pay.';
            }
          } else if (optionId === 'negotiate') {
            if (Math.random() > 0.3) {
              resultMessage = 'Your negotiation was successful!';
            } else {
              actualWealthChange = 0;
              actualHappinessChange = -5;
              resultMessage = 'Your negotiation failed.';
            }
          }
        } else if (state.todayScenario.title === 'Friend Needs a Loan') {
          if (optionId === 'lend' || optionId === 'partial') {
            const amount = optionId === 'lend' ? 500 : 250;
            actualWealthChange = -amount;
            const investment: LongTermInvestment = {
              id: `loan-${Date.now()}`, dayStarted: state.currentDay,
              dayResolves: state.currentDay + 5, type: 'friend-loan',
              amount, description: `Friend loan ($${amount})`, resolved: false,
            };
            resultMessage = `You lent $${amount}. They promised to repay in 5 days.`;
            set({ longTermInvestments: [...state.longTermInvestments, investment] });
          }
        }

        get().updateStats({ wealth: actualWealthChange, happiness: actualHappinessChange, knowledge: actualKnowledgeChange });

        const updatedScenario = {
          ...state.todayScenario, completed: true,
          resultMessage: resultMessage || 'Your decision has been made.',
          resultWealthChange: actualWealthChange,
          resultHappinessChange: actualHappinessChange,
          resultKnowledgeChange: actualKnowledgeChange,
        };
        set({ todayScenario: updatedScenario, lastScenarioDay: state.currentDay });

        const needsFeedback = state.todayScenario.title === 'Stock Market Dip' ||
                              state.todayScenario.title === 'Overtime Opportunity' ||
                              actualWealthChange !== option.wealthChange ||
                              actualHappinessChange !== option.happinessChange ||
                              actualKnowledgeChange !== option.knowledgeChange;

        return needsFeedback ? { wealthChange: actualWealthChange, happinessChange: actualHappinessChange, knowledgeChange: actualKnowledgeChange, message: resultMessage } : null;
      },

      // ── Stocks ──
      buyStock: (stockId, shares) => {
        const state = get();
        const stock = state.stocks.find(s => s.id === stockId);
        if (!stock || stock.price * shares > state.stats.wealth) return;
        const portfolio = { ...state.portfolio };
        if (portfolio[stockId]) {
          const totalCost = portfolio[stockId].avgPrice * portfolio[stockId].shares + stock.price * shares;
          portfolio[stockId] = { shares: portfolio[stockId].shares + shares, avgPrice: totalCost / (portfolio[stockId].shares + shares) };
        } else {
          portfolio[stockId] = { shares, avgPrice: stock.price };
        }
        get().updateStats({ wealth: -stock.price * shares });
        set({ portfolio });
      },
      sellStock: (stockId, shares) => {
        const state = get();
        const stock = state.stocks.find(s => s.id === stockId);
        const holding = state.portfolio[stockId];
        if (!stock || !holding || holding.shares < shares) return;
        const portfolio = { ...state.portfolio };
        if (holding.shares === shares) delete portfolio[stockId];
        else portfolio[stockId] = { ...holding, shares: holding.shares - shares };
        get().updateStats({ wealth: stock.price * shares });
        set({ portfolio });
      },
      updateStockPrices: () => {
        set((state) => ({
          stocks: state.stocks.map(stock => {
            const change = (Math.random() - 0.5) * 0.05;
            const newPrice = Math.max(1, stock.price * (1 + change));
            const priceChange = newPrice - stock.price;
            const changePercent = (priceChange / stock.price) * 100;
            const newHistory = [...(stock.priceHistory || []), newPrice].slice(-30);
            const recentHistory = newHistory.slice(-5);
            const volumeChange = (Math.random() - 0.5) * 0.2;
            return {
              ...stock, price: newPrice, change: priceChange, changePercent,
              open: stock.price, high: Math.max(...recentHistory), low: Math.min(...recentHistory),
              volume: Math.max(10000, Math.floor(stock.volume * (1 + volumeChange))),
              priceHistory: newHistory,
            };
          }),
        }));
      },

      // ── Learning Path ──
      completeLesson: (lessonId, stars) => {
        const state = get();
        const lesson = state.lessons.find(l => l.id === lessonId);
        if (!lesson || lesson.completed) return;

        // Apply rewards scaled by stars (1-3)
        const multiplier = stars / 3;
        get().updateStats({
          wealth: lesson.wealthReward * multiplier,
          knowledge: lesson.knowledgeReward * multiplier,
          happiness: lesson.happinessReward,
        });

        // Mark completed and unlock next lesson
        const updatedLessons = state.lessons.map(l => {
          if (l.id === lessonId) return { ...l, completed: true, stars };
          // Unlock the next lesson in sequence
          if (l.order === lesson.order + 1 && !l.unlocked) return { ...l, unlocked: true };
          return l;
        });

        set({ lessons: updatedLessons });
        get().checkAchievements();
      },

      // ── Marketplace ──
      purchaseItem: (itemId) => {
        const state = get();
        const item = state.marketplaceItems.find(i => i.id === itemId);
        if (!item || item.price > state.stats.wealth || item.owned) return;
        get().updateStats({ wealth: -item.price, happiness: item.happinessBoost });
        set({ marketplaceItems: state.marketplaceItems.map(i => i.id === itemId ? { ...i, owned: true } : i) });
      },

      // ── Bank ──
      depositSavings: (amount) => {
        const state = get();
        if (amount > state.stats.wealth) return;
        get().updateStats({ wealth: -amount });
        set({ bankAccount: { ...state.bankAccount, savings: state.bankAccount.savings + amount } });
      },
      withdrawSavings: (amount) => {
        const state = get();
        if (amount > state.bankAccount.savings) return;
        get().updateStats({ wealth: amount });
        set({ bankAccount: { ...state.bankAccount, savings: state.bankAccount.savings - amount } });
      },
      takeLoan: (amount) => {
        const state = get();
        const loan: Loan = { id: `loan-${Date.now()}`, amount, interestRate: 0.05, takenAt: state.currentDay, daysRemaining: 30 };
        get().updateStats({ wealth: amount });
        set({ bankAccount: { ...state.bankAccount, loans: [...state.bankAccount.loans, loan] } });
      },

      // ── Daily Reset ──
      processDailyReset: () => {
        if (typeof window === 'undefined') return;
        const state = get();
        const today = new Date().toDateString();
        const lastReset = localStorage.getItem('lastReset');
        if (lastReset === today) return;

        const interest = state.bankAccount.savings * 0.001;
        const newSavings = state.bankAccount.savings + interest;
        const updatedLoans = state.bankAccount.loans.map(l => ({ ...l, daysRemaining: l.daysRemaining - 1 })).filter(l => l.daysRemaining > 0);
        const paidLoans = state.bankAccount.loans.filter(l => l.daysRemaining <= 0);
        const totalLoanPayment = paidLoans.reduce((sum, l) => sum + l.amount * (1 + l.interestRate), 0);

        if (interest > 0) get().updateStats({ wealth: interest });
        if (totalLoanPayment > 0) get().updateStats({ wealth: -totalLoanPayment });
        set({ bankAccount: { savings: newSavings, dailyInterest: interest, loans: updatedLoans } });

        if (state.stats.happiness < 30) {
          const newLowDays = state.lowHappinessDays + 1;
          if (newLowDays >= 3) get().updateStats({ wealth: -10 });
          set({ lowHappinessDays: newLowDays });
        } else {
          set({ lowHappinessDays: 0 });
        }

        get().updateStockPrices();

        const newDay = state.currentDay + 1;
        set({ currentDay: newDay });

        if (state.profile && (newDay > state.lastScenarioDay || !state.todayScenario || state.todayScenario.completed)) {
          const scenario = generateDailyScenario(newDay, state.profile);
          set({ todayScenario: scenario, lastScenarioDay: newDay });
        }
        localStorage.setItem('lastReset', today);
      },

      // ── Next Day ──
      nextDay: () => {
        const state = get();

        const interest = state.bankAccount.savings * 0.001;
        const newSavings = state.bankAccount.savings + interest;
        const updatedLoans = state.bankAccount.loans.map(l => ({ ...l, daysRemaining: l.daysRemaining - 1 })).filter(l => l.daysRemaining > 0);
        const paidLoans = state.bankAccount.loans.filter(l => l.daysRemaining <= 0);
        const totalLoanPayment = paidLoans.reduce((sum, l) => sum + l.amount * (1 + l.interestRate), 0);

        if (interest > 0) get().updateStats({ wealth: interest });
        if (totalLoanPayment > 0) get().updateStats({ wealth: -totalLoanPayment });
        set({ bankAccount: { savings: newSavings, dailyInterest: interest, loans: updatedLoans } });

        if (state.stats.happiness < 30) {
          const newLowDays = state.lowHappinessDays + 1;
          if (newLowDays >= 3) get().updateStats({ wealth: -10 });
          set({ lowHappinessDays: newLowDays });
        } else {
          set({ lowHappinessDays: 0 });
        }

        get().updateStockPrices();

        const newDay = state.currentDay + 1;
        const resolvedInvestments = state.longTermInvestments.filter(inv => !inv.resolved && newDay >= inv.dayResolves);
        let investmentResultMessage = '';

        if (resolvedInvestments.length > 0) {
          resolvedInvestments.forEach(inv => {
            let result = 0;
            let message = '';
            if (inv.type === 'startup') {
              if (Math.random() > 0.6) {
                result = 500 + Math.random() * 1500;
                message = `Your $${inv.amount} startup investment succeeded! +$${result.toFixed(2)}`;
              } else {
                message = `Your $${inv.amount} startup investment failed. Total loss.`;
              }
            } else if (inv.type === 'researched-startup') {
              if (Math.random() > 0.5) {
                result = 200 + Math.random() * 300;
                message = `Your researched investment paid off! +$${result.toFixed(2)}`;
              } else {
                result = -300 - Math.random() * 200;
                message = `Despite research, the investment lost $${Math.abs(result).toFixed(2)}.`;
              }
            } else if (inv.type === 'friend-loan') {
              if (Math.random() > 0.3) {
                result = inv.amount * 1.1;
                message = `Your friend repaid $${result.toFixed(2)} with interest!`;
              } else {
                message = `Your friend hasn't repaid the $${inv.amount} loan.`;
              }
            }
            get().updateStats({ wealth: result });
            investmentResultMessage = message;
          });
          set({
            longTermInvestments: state.longTermInvestments.map(inv =>
              resolvedInvestments.some(r => r.id === inv.id) ? { ...inv, resolved: true } : inv
            ),
          });
        }

        const yesterdayNews = state.todayNews;
        set({ currentDay: newDay });

        if (state.profile) {
          if (investmentResultMessage) {
            const investmentScenario: FinancialScenario = {
              id: `investment-result-${newDay}`, day: newDay,
              title: 'Investment Update', description: investmentResultMessage,
              options: [], completed: true, resultMessage: investmentResultMessage,
            };
            set({ todayScenario: investmentScenario, todayNews: generateDailyNews(newDay), lastScenarioDay: newDay });
          } else {
            set({ todayScenario: generateDailyScenario(newDay, state.profile), todayNews: generateDailyNews(newDay), lastScenarioDay: newDay });
          }
        }

        if (yesterdayNews?.stockImpact) {
          setTimeout(() => {
            yesterdayNews.stockImpact!.forEach(impact => {
              const stock = get().stocks.find(s => s.id === impact.stockId);
              if (stock) {
                const newPrice = stock.price * (1 + impact.impactPercent / 100);
                set({
                  stocks: get().stocks.map(s =>
                    s.id === impact.stockId
                      ? { ...s, price: newPrice, change: newPrice - stock.price, changePercent: impact.impactPercent, priceHistory: [...(s.priceHistory || []), newPrice].slice(-30) }
                      : s
                  ),
                });
              }
            });
          }, 100);
        }

        get().checkAchievements();
      },

      // ── Achievements ──
      checkAchievements: () => {
        const state = get();
        const updated = state.achievements.map(ach => {
          if (ach.unlocked) return ach;
          let unlock = false;
          switch (ach.id) {
            case 'first-million': unlock = state.stats.wealth >= 1000000; break;
            case 'knowledge-master': unlock = state.stats.knowledge >= 100; break;
            case 'speedrunner': unlock = state.stats.wealth >= 100000 && state.currentDay <= 50; break;
            case 'balanced-life': unlock = state.stats.wealth >= 50000 && state.stats.happiness >= 70 && state.stats.knowledge >= 70; break;
            case 'stock-guru': {
              const pv = Object.entries(state.portfolio).reduce((s, [id]) => {
                const st = state.stocks.find(x => x.id === id);
                return s + (st ? st.price * state.portfolio[id].shares : 0);
              }, 0);
              const ii = Object.values(state.portfolio).reduce((s, h) => s + h.avgPrice * h.shares, 0);
              unlock = pv >= ii * 2 && ii > 0;
              break;
            }
          }
          return unlock ? { ...ach, unlocked: true, unlockedAt: Date.now() } : ach;
        });
        set({ achievements: updated });
      },

      // ── Reset ──
      resetGame: () => {
        set({
          stats: { wealth: 5000, happiness: 60, knowledge: 40 },
          profile: null, currentDay: 1, startDate: new Date().toISOString(),
          lastScenarioDay: 0, portfolio: {}, stocks: initialStocks,
          bankAccount: { savings: 0, dailyInterest: 0, loans: [] },
          marketplaceItems: initialMarketplace, lessons: initialLessons,
          achievements: initialAchievements, todayScenario: null,
          longTermInvestments: [], todayNews: null,
          lowHappinessDays: 0, initialized: false,
        });
        if (typeof window !== 'undefined') localStorage.removeItem('lastReset');
      },
    }),
    {
      name: 'financial-life-sim-storage',
      storage: createJSONStorage(() => {
        if (typeof window !== 'undefined') return localStorage;
        return { getItem: () => null, setItem: () => {}, removeItem: () => {} };
      }),
    }
  )
);
