'use client';

import { useGameStore } from '@/store/gameStore';
import { IconNewspaper, IconLightbulb } from './Icons';

const catBadge: Record<string, { bg: string; text: string; border: string }> = {
  tech:       { bg: '#E8EAF6', text: '#4169E1', border: '#C5CAE9' },
  finance:    { bg: '#E8F5E9', text: '#2E7D32', border: '#C8E6C9' },
  healthcare: { bg: '#FFEBEE', text: '#C62828', border: '#FFCDD2' },
  retail:     { bg: '#FFFDE7', text: '#F9A825', border: '#FFF9C4' },
  energy:     { bg: '#FFF3E0', text: '#E64A19', border: '#FFE0B2' },
  market:     { bg: '#F3E5F5', text: '#7B1FA2', border: '#E1BEE7' },
  general:    { bg: '#F0F0F0', text: '#616161', border: '#E0E0E0' },
};

export default function Newspaper() {
  const { todayNews, currentDay } = useGameStore();

  if (!todayNews) {
    return (
      <div className="panel" style={{ padding: '32px', textAlign: 'center' }}>
        <IconNewspaper size={48} style={{ color: '#9E9E9E', marginBottom: '12px' }} />
        <p style={{ color: '#9E9E9E' }}>No news available today.</p>
      </div>
    );
  }

  const badge = catBadge[todayNews.category] || catBadge.general;

  return (
    <div className="panel animate-slide-up" style={{ overflow: 'hidden' }}>
      {/* Masthead */}
      <div style={{ background: 'linear-gradient(135deg, #4169E1, #5C6BC0)', padding: '24px', textAlign: 'center' }}>
        <h1 className="font-display" style={{ fontSize: '28px', fontWeight: 700, color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <IconNewspaper size={28} style={{ color: '#FFFFFF' }} />
          Financial Times
        </h1>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginTop: '8px', fontSize: '12px', color: 'rgba(255,255,255,0.8)' }}>
          <span>Day {currentDay}</span>
          <span>&middot;</span>
          <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</span>
        </div>
      </div>

      <div style={{ padding: '28px' }}>
        <span style={{
          display: 'inline-flex', alignItems: 'center', padding: '4px 12px', borderRadius: '999px',
          fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', marginBottom: '16px',
          background: badge.bg, color: badge.text, border: `1px solid ${badge.border}`,
        }}>
          {todayNews.category}
        </span>

        <h2 className="font-display" style={{ fontSize: '26px', fontWeight: 700, color: '#2D2D2D', lineHeight: 1.3, marginBottom: '16px' }}>
          {todayNews.headline}
        </h2>

        <div style={{ borderLeft: '3px solid #4169E1', paddingLeft: '16px', marginBottom: '20px' }}>
          <p style={{ color: '#616161', lineHeight: 1.7, whiteSpace: 'pre-line' }}>{todayNews.content}</p>
        </div>

        <div style={{ background: '#FFFDE7', border: '1px solid #FFF9C4', borderRadius: '14px', padding: '16px', marginBottom: '20px' }}>
          <p style={{ fontSize: '13px', color: '#F9A825' }}>
            <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}><IconLightbulb size={14} style={{ color: '#F9A825' }} /> Tip:</strong> Read carefully and think about how this might affect related industries. Stock prices will react tomorrow!
          </p>
        </div>

        <div style={{ paddingTop: '20px', borderTop: '1px solid #E0E0E0', textAlign: 'center', fontSize: '12px', color: '#BDBDBD' }}>
          Financial Times &mdash; Your Daily Source for Market News
        </div>
      </div>
    </div>
  );
}
