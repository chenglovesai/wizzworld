'use client';

import { useState } from 'react';
import { useGameStore } from '@/store/gameStore';
import { IconDashboard } from './Icons';
import Sidebar from './Sidebar';
import StatBars from './StatBars';
import DailyScenario from './DailyScenario';
import StockMarket from './StockMarket';
import Newspaper from './Newspaper';
import LearningCenter from './LearningCenter';
import Bank from './Bank';
import Marketplace from './Marketplace';
import Leaderboard from './Leaderboard';

type View = 'dashboard' | 'stocks' | 'newspaper' | 'learning' | 'bank' | 'marketplace' | 'leaderboard';

export default function Dashboard() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const { currentDay, profile, todayScenario, nextDay } = useGameStore();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', background: '#F8F9FA' }}>
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      <main style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div>
              <h1 className="font-display" style={{ fontSize: '24px', fontWeight: 700, color: '#2D2D2D' }}>
                {currentView === 'dashboard' ? (
                <>
                  <IconDashboard size={24} style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '8px' }} />
                  Dashboard
                </>
              ) : currentView.charAt(0).toUpperCase() + currentView.slice(1)}
              </h1>
              {profile && <p style={{ fontSize: '12px', color: '#9E9E9E', marginTop: '2px' }}>{profile.job} &middot; {profile.financialGoal}</p>}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div className="panel" style={{ padding: '8px 18px', textAlign: 'center' }}>
                <div className="font-display" style={{ fontSize: '18px', fontWeight: 700, color: '#FF8C69' }}>Day {currentDay}</div>
                {currentDay <= 100 && <div style={{ fontSize: '10px', color: '#9E9E9E' }}>{100 - currentDay} left</div>}
              </div>
              {todayScenario?.completed && (
                <button type="button" onClick={nextDay} className="btn-gold">Next Day →</button>
              )}
            </div>
          </div>
          <div style={{ marginBottom: '20px' }}><StatBars /></div>
          <div className="animate-fade-in" key={currentView}>
            {currentView === 'dashboard' && <DailyScenario />}
            {currentView === 'stocks' && <StockMarket />}
            {currentView === 'newspaper' && <Newspaper />}
            {currentView === 'learning' && <LearningCenter />}
            {currentView === 'bank' && <Bank />}
            {currentView === 'marketplace' && <Marketplace />}
            {currentView === 'leaderboard' && <Leaderboard />}
          </div>
        </div>
      </main>
    </div>
  );
}
