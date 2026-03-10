'use client';

import { useGameStore } from '@/store/gameStore';
import { IconWealth, IconHappiness, IconKnowledge, IconWarning } from './Icons';

export default function StatBars() {
  const { stats, lowHappinessDays } = useGameStore();

  const formatWealth = (v: number) => {
    if (v >= 1_000_000) return `$${(v / 1_000_000).toFixed(2)}M`;
    if (v >= 1_000) return `$${(v / 1_000).toFixed(1)}K`;
    return `$${v.toFixed(0)}`;
  };

  const bars = [
    { label: 'Wealth',    Icon: IconWealth,    value: Math.min(100, (stats.wealth / 100_000) * 100), display: formatWealth(stats.wealth), cls: 'bar-wealth',    color: '#32CD32' },
    { label: 'Happiness', Icon: IconHappiness, value: stats.happiness, display: `${stats.happiness.toFixed(0)}%`, cls: 'bar-happiness', color: '#FFD700' },
    { label: 'Knowledge', Icon: IconKnowledge, value: stats.knowledge, display: `${stats.knowledge.toFixed(0)}%`, cls: 'bar-knowledge', color: '#9370DB' },
  ];

  return (
    <div className="panel" style={{ padding: '20px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '24px' }}>
        {bars.map((bar) => (
          <div key={bar.label}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '13px', fontWeight: 600, color: '#616161', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <bar.Icon size={16} style={{ color: bar.color }} />{bar.label}
              </span>
              <span style={{ fontSize: '14px', fontWeight: 800, color: bar.color }}>{bar.display}</span>
            </div>
            <div style={{ height: '12px', background: '#F0F0F0', borderRadius: '999px', overflow: 'hidden' }}>
              <div className={bar.cls} style={{ height: '100%', borderRadius: '999px', width: `${bar.value}%`, transition: 'width 0.7s ease-out' }} />
            </div>
          </div>
        ))}
      </div>
      {stats.happiness < 30 && (
        <div style={{ marginTop: '12px', fontSize: '12px', color: '#E53935', background: '#FFEBEE', border: '1px solid #FFCDD2', borderRadius: '10px', padding: '8px 12px' }}>
          <IconWarning size={14} style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '4px' }} />
          Low happiness! {lowHappinessDays >= 3 && 'Penalty: -$10/day'}
        </div>
      )}
    </div>
  );
}
