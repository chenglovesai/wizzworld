'use client';

import { IconDashboard, IconNewspaper, IconStocks, IconLearn, IconBank, IconShop, IconTrophy } from './Icons';

type View = 'dashboard' | 'stocks' | 'newspaper' | 'learning' | 'bank' | 'marketplace' | 'leaderboard';

interface SidebarProps {
  currentView: View;
  setCurrentView: (view: View) => void;
}

const MENU = [
  { id: 'dashboard' as View,    label: 'Dashboard',   Icon: IconDashboard },
  { id: 'newspaper' as View,    label: 'Newspaper',   Icon: IconNewspaper },
  { id: 'stocks' as View,       label: 'Stocks',      Icon: IconStocks },
  { id: 'learning' as View,     label: 'Learn',       Icon: IconLearn },
  { id: 'bank' as View,         label: 'Bank',        Icon: IconBank },
  { id: 'marketplace' as View,  label: 'Shop',        Icon: IconShop },
  { id: 'leaderboard' as View,  label: 'Leaderboard', Icon: IconTrophy },
];

export default function Sidebar({ currentView, setCurrentView }: SidebarProps) {
  return (
    <aside style={{
      width: '220px', minHeight: '100vh', background: '#FFFFFF',
      borderRight: '1px solid #E0E0E0', padding: '16px',
      display: 'flex', flexDirection: 'column', gap: '4px',
    }}>
      <div style={{ padding: '4px 8px', marginBottom: '8px', textAlign: 'center' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" alt="Wealth Wizards" style={{ width: '100px', height: 'auto', margin: '0 auto 2px', display: 'block' }} />
        <div className="font-display" style={{ fontSize: '11px', fontWeight: 700, color: '#4169E1', letterSpacing: '0.02em' }}>Wealth Life</div>
      </div>
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '2px', flex: 1 }}>
        {MENU.map((item) => {
          const active = currentView === item.id;
          return (
            <button key={item.id} onClick={() => setCurrentView(item.id)} style={{
              display: 'flex', alignItems: 'center', gap: '10px',
              padding: '10px 12px', borderRadius: '12px', fontSize: '14px',
              fontWeight: active ? 700 : 500, border: 'none',
              background: active ? '#E8EAF6' : 'transparent',
              color: active ? '#4169E1' : '#616161',
              cursor: 'pointer', transition: 'all 0.15s ease', textAlign: 'left',
            }}>
              <item.Icon size={18} style={{ color: 'inherit' }} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
