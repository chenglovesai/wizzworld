'use client';

import { useState } from 'react';
import { useGameStore } from '@/store/gameStore';
import { IconSleep, IconCelebrate, IconWealth, IconHappiness, IconKnowledge } from './Icons';

export default function DailyScenario() {
  const { todayScenario, completeScenario, currentDay, nextDay } = useGameStore();
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  if (!todayScenario) {
    return (
      <div className="panel" style={{ padding: '32px', textAlign: 'center' }}>
        <div className="animate-float" style={{ display: 'inline-block' }}>
          <IconSleep size={48} style={{ color: '#9E9E9E', marginBottom: '12px' }} />
        </div>
        <p style={{ color: '#757575' }}>No scenario today. Rest up for tomorrow!</p>
      </div>
    );
  }

  if (todayScenario.completed) {
    const hasResult = todayScenario.resultMessage ||
      todayScenario.resultWealthChange !== undefined ||
      todayScenario.resultHappinessChange !== undefined ||
      todayScenario.resultKnowledgeChange !== undefined;

    return (
      <div className="panel animate-slide-up" style={{ padding: '32px' }}>
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <IconCelebrate size={48} style={{ color: '#F9A825', marginBottom: '8px' }} />
          <h2 className="font-display" style={{ fontSize: '24px', fontWeight: 700, color: '#2D2D2D' }}>Decision Made!</h2>
        </div>

        {hasResult && (
          <div style={{ marginBottom: '24px' }}>
            {todayScenario.resultMessage && (
              <p style={{ color: '#616161', textAlign: 'center', fontSize: '15px', marginBottom: '16px' }}>{todayScenario.resultMessage}</p>
            )}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
              {todayScenario.resultWealthChange !== undefined && todayScenario.resultWealthChange !== 0 && (
                <div style={{
                  borderRadius: '14px', padding: '16px', textAlign: 'center',
                  background: todayScenario.resultWealthChange > 0 ? '#E8F5E9' : '#FFEBEE',
                  border: `1px solid ${todayScenario.resultWealthChange > 0 ? '#C8E6C9' : '#FFCDD2'}`,
                }}>
                  <div style={{ fontSize: '11px', color: '#757575', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}><IconWealth size={12} /> Wealth</div>
                  <div style={{ fontSize: '18px', fontWeight: 800, color: todayScenario.resultWealthChange > 0 ? '#2E7D32' : '#C62828' }}>
                    {todayScenario.resultWealthChange > 0 ? '+' : ''}${todayScenario.resultWealthChange.toFixed(2)}
                  </div>
                </div>
              )}
              {todayScenario.resultHappinessChange !== undefined && todayScenario.resultHappinessChange !== 0 && (
                <div style={{
                  borderRadius: '14px', padding: '16px', textAlign: 'center',
                  background: todayScenario.resultHappinessChange > 0 ? '#FFFDE7' : '#FFEBEE',
                  border: `1px solid ${todayScenario.resultHappinessChange > 0 ? '#FFF9C4' : '#FFCDD2'}`,
                }}>
                  <div style={{ fontSize: '11px', color: '#757575', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}><IconHappiness size={12} /> Happiness</div>
                  <div style={{ fontSize: '18px', fontWeight: 800, color: todayScenario.resultHappinessChange > 0 ? '#F9A825' : '#C62828' }}>
                    {todayScenario.resultHappinessChange > 0 ? '+' : ''}{todayScenario.resultHappinessChange.toFixed(1)}%
                  </div>
                </div>
              )}
              {todayScenario.resultKnowledgeChange !== undefined && todayScenario.resultKnowledgeChange !== 0 && (
                <div style={{
                  borderRadius: '14px', padding: '16px', textAlign: 'center',
                  background: todayScenario.resultKnowledgeChange > 0 ? '#F3E5F5' : '#FFEBEE',
                  border: `1px solid ${todayScenario.resultKnowledgeChange > 0 ? '#E1BEE7' : '#FFCDD2'}`,
                }}>
                  <div style={{ fontSize: '11px', color: '#757575', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}><IconKnowledge size={12} /> Knowledge</div>
                  <div style={{ fontSize: '18px', fontWeight: 800, color: todayScenario.resultKnowledgeChange > 0 ? '#7B1FA2' : '#C62828' }}>
                    {todayScenario.resultKnowledgeChange > 0 ? '+' : ''}{todayScenario.resultKnowledgeChange.toFixed(1)}%
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        <div style={{ textAlign: 'center' }}>
          <p style={{ color: '#9E9E9E', marginBottom: '12px', fontSize: '13px' }}>Ready for the next day?</p>
          <button onClick={nextDay} className="btn-gold">Advance to Day {currentDay + 1} →</button>
        </div>
      </div>
    );
  }

  const handleSubmit = () => { if (selectedOption) completeScenario(selectedOption); };

  return (
    <div className="panel animate-slide-up" style={{ padding: '32px' }}>
      <div style={{ marginBottom: '20px' }}>
        <h2 className="font-display" style={{ fontSize: '22px', fontWeight: 700, color: '#2D2D2D', marginBottom: '8px' }}>{todayScenario.title}</h2>
        <p style={{ color: '#616161', lineHeight: 1.7 }}>{todayScenario.description}</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
        {todayScenario.options.map((option) => (
          <button key={option.id} type="button" onClick={() => setSelectedOption(option.id)} style={{
            width: '100%', padding: '14px 16px', borderRadius: '14px', textAlign: 'left',
            border: selectedOption === option.id ? '2px solid #4169E1' : '2px solid #E0E0E0',
            background: selectedOption === option.id ? '#E8EAF6' : '#FFFFFF',
            color: '#2D2D2D', cursor: 'pointer', fontSize: '14px', fontWeight: 500,
            transition: 'all 0.15s ease',
            boxShadow: selectedOption === option.id ? '0 0 0 3px rgba(65,105,225,0.12)' : '0 1px 3px rgba(0,0,0,0.05)',
          }}>
            {option.text}
            {selectedOption === option.id && <span style={{ float: 'right', color: '#4169E1' }}>✓</span>}
          </button>
        ))}
      </div>

      {selectedOption && <button onClick={handleSubmit} className="btn-primary" style={{ width: '100%' }}>Confirm Decision</button>}
    </div>
  );
}
