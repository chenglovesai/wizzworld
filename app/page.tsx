'use client';

import { useEffect, useState } from 'react';
import { useGameStore } from '@/store/gameStore';
import Onboarding from '@/components/Onboarding';
import Dashboard from '@/components/Dashboard';

export default function Home() {
  const [hydrated, setHydrated] = useState(false);
  const { initialized, processDailyReset } = useGameStore();

  useEffect(() => {
    setHydrated(true);
    processDailyReset();
  }, [processDailyReset]);

  // Wait for Zustand to hydrate from localStorage before rendering
  if (!hydrated) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#F8F9FA' }}>
        <div className="font-display" style={{ color: '#4169E1', fontSize: '18px' }}>Loading Wealth Wizards...</div>
      </div>
    );
  }

  if (!initialized) {
    return <Onboarding />;
  }

  return <Dashboard />;
}
