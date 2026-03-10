'use client';

import { useGameStore } from '@/store/gameStore';
import { IconTrophy, IconStar, IconChart, IconMedal } from './Icons';

const MOCK_LEADERBOARD = [
  { rank: 1, name: 'FinanceMaster', wealth: 1250000, day: 100, job: 'Finance' },
  { rank: 2, name: 'StockGuru',     wealth: 980000,  day: 95,  job: 'Tech' },
  { rank: 3, name: 'WealthBuilder', wealth: 875000,  day: 100, job: 'Entrepreneurship' },
  { rank: 4, name: 'SmartInvestor', wealth: 720000,  day: 88,  job: 'Finance' },
  { rank: 5, name: 'MoneyMaker',    wealth: 650000,  day: 100, job: 'Tech' },
];

const RANK_STYLES: Record<number, { bg: string; text: string; rank: 1 | 2 | 3 }> = {
  1: { bg: '#FFFDE7', text: '#F9A825', rank: 1 },
  2: { bg: '#F0F0F0', text: '#757575', rank: 2 },
  3: { bg: '#FFF3E0', text: '#E64A19', rank: 3 },
};

export default function Leaderboard() {
  const { stats, currentDay, profile, achievements } = useGameStore();
  const playerRank = 47;
  const unlockedAchievements = achievements.filter(a => a.unlocked);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Player Rank */}
      <div className="panel" style={{ padding: '24px' }}>
        <h2 className="font-display" style={{ fontSize: '22px', fontWeight: 700, color: '#2D2D2D', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <IconTrophy size={22} style={{ color: '#F9A825' }} />
          Your Ranking
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
          {[
            { label: 'Global Rank', val: `#${playerRank}`, color: '#FF8C69' },
            { label: 'Total Wealth', val: `$${stats.wealth.toFixed(2)}`, color: '#32CD32' },
            { label: 'Day', val: `${currentDay}`, color: '#4169E1' },
          ].map(item => (
            <div key={item.label}>
              <div style={{ fontSize: '10px', color: '#9E9E9E', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px', fontWeight: 700 }}>{item.label}</div>
              <div style={{ fontSize: '24px', fontWeight: 800, color: item.color }}>{item.val}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div className="panel" style={{ padding: '24px' }}>
        <h2 className="font-display" style={{ fontSize: '18px', fontWeight: 700, color: '#2D2D2D', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <IconStar size={18} style={{ color: '#FFD700' }} />
          Achievements
        </h2>
        {unlockedAchievements.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            {unlockedAchievements.map(ach => (
              <div key={ach.id} style={{
                background: '#FFFDE7', border: '1px solid #FFF9C4', borderRadius: '12px',
                padding: '12px', display: 'flex', alignItems: 'center', gap: '12px',
              }}>
                <IconTrophy size={24} style={{ color: '#F9A825' }} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '13px', color: '#F9A825' }}>{ach.name}</div>
                  <div style={{ fontSize: '10px', color: '#9E9E9E' }}>{ach.description}</div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ fontSize: '13px', color: '#9E9E9E' }}>No achievements yet. Keep playing!</p>
        )}
      </div>

      {/* Leaderboard */}
      <div className="panel" style={{ padding: '24px' }}>
        <h2 className="font-display" style={{ fontSize: '18px', fontWeight: 700, color: '#2D2D2D', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <IconChart size={18} style={{ color: '#4169E1' }} />
          Global Leaderboard
        </h2>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', fontSize: '13px', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #E0E0E0' }}>
                {['Rank', 'Player', 'Job', 'Wealth', 'Day'].map((h, i) => (
                  <th key={h} style={{ padding: '10px 16px', fontSize: '10px', color: '#9E9E9E', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700, textAlign: i >= 3 ? 'right' : 'left' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MOCK_LEADERBOARD.map(player => {
                const style = RANK_STYLES[player.rank];
                return (
                  <tr key={player.rank} style={{ borderBottom: '1px solid #F0F0F0', background: style?.bg || 'transparent' }}>
                    <td style={{ padding: '10px 16px', fontWeight: 800, color: style?.text || '#757575', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    {style?.rank && <IconMedal rank={style.rank} size={18} />}
                    #{player.rank}
                  </td>
                    <td style={{ padding: '10px 16px', fontWeight: 700, color: '#2D2D2D' }}>{player.name}</td>
                    <td style={{ padding: '10px 16px', color: '#757575' }}>{player.job}</td>
                    <td style={{ padding: '10px 16px', textAlign: 'right', fontWeight: 700, color: '#32CD32' }}>${player.wealth.toLocaleString()}</td>
                    <td style={{ padding: '10px 16px', textAlign: 'right', color: '#757575' }}>{player.day}</td>
                  </tr>
                );
              })}
              <tr style={{ background: '#E8EAF6', border: '2px solid #4169E1' }}>
                <td style={{ padding: '10px 16px', fontWeight: 800, color: '#4169E1' }}>#{playerRank}</td>
                <td style={{ padding: '10px 16px', fontWeight: 700, color: '#4169E1' }}>You</td>
                <td style={{ padding: '10px 16px', color: '#5C6BC0' }}>{profile?.job || 'N/A'}</td>
                <td style={{ padding: '10px 16px', textAlign: 'right', fontWeight: 700, color: '#4169E1' }}>${stats.wealth.toLocaleString()}</td>
                <td style={{ padding: '10px 16px', textAlign: 'right', color: '#5C6BC0' }}>{currentDay}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div style={{ background: '#E8EAF6', border: '1px solid #C5CAE9', borderRadius: '12px', padding: '14px' }}>
        <p style={{ fontSize: '12px', color: '#5C6BC0' }}>
          <strong>Note:</strong> Demo leaderboard. In production, rankings update in real-time from a server.
        </p>
      </div>
    </div>
  );
}
