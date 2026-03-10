'use client';

import { useState } from 'react';
import { useGameStore } from '@/store/gameStore';
import { JOBS, FINANCIAL_GOALS, HOUSE_TYPES, RISK_TOLERANCES } from '@/lib/gameData';
import type { PlayerProfile } from '@/types/game';
import { IconBriefcase, IconChart, IconBuilding, IconLearn, IconShop, IconRocket, IconWealth, IconHouse, IconPalmTree, IconScale, IconTurtle, IconPerson, IconTarget, type IconProps } from './Icons';

const JOB_ICONS: Record<string, React.ComponentType<IconProps>> = {
  Tech: IconBriefcase, Finance: IconChart, Healthcare: IconBuilding,
  Education: IconLearn, Retail: IconShop, Entrepreneurship: IconRocket,
};
const GOAL_ICONS: Record<string, React.ComponentType<IconProps>> = {
  'Save $100K': IconWealth, 'Buy a house': IconHouse, 'Start a business': IconBuilding,
  'Retire early': IconPalmTree, 'Build wealth': IconChart,
};

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const [job, setJob] = useState('');
  const [financialGoal, setFinancialGoal] = useState('');
  const [houseType, setHouseType] = useState('');
  const [riskTolerance, setRiskTolerance] = useState('Moderate');
  const initializeGame = useGameStore((s) => s.initializeGame);

  const canGoNext = () => {
    if (step === 1) return job !== '';
    if (step === 2) return financialGoal !== '';
    if (step === 3) return houseType !== '';
    if (step === 4) return riskTolerance !== '';
    return false;
  };
  const goNext = () => {
    if (step < 4) setStep(step + 1);
    else initializeGame({ job, financialGoal, houseType, riskTolerance } as PlayerProfile);
  };
  const goBack = () => { if (step > 1) setStep(step - 1); };

  const card = (selected: boolean): React.CSSProperties => ({
    display: 'flex', alignItems: 'center', gap: '12px', width: '100%',
    padding: '14px 16px', borderRadius: '14px',
    border: selected ? '2px solid #4169E1' : '2px solid #E0E0E0',
    background: selected ? '#E8EAF6' : '#FFFFFF',
    color: '#2D2D2D', cursor: 'pointer', textAlign: 'left',
    fontSize: '14px', fontWeight: 600, transition: 'all 0.15s ease',
    boxShadow: selected ? '0 0 0 3px rgba(65,105,225,0.15)' : '0 1px 4px rgba(0,0,0,0.06)',
  });

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px', background: 'linear-gradient(135deg, #E8EAF6 0%, #E8F5E9 50%, #FFFDE7 100%)' }}>
      <div style={{ width: '100%', maxWidth: '640px', padding: '36px', borderRadius: '20px', background: '#FFFFFF', boxShadow: '0 8px 40px rgba(0,0,0,0.1)', border: '1px solid #E0E0E0' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="Wealth Wizards" style={{ width: '180px', height: 'auto', margin: '0 auto 8px', display: 'block' }} />
          <h1 className="font-display" style={{ fontSize: '28px', fontWeight: 700, color: '#4169E1', marginBottom: '2px' }}>Wealth Wizards</h1>
          <p style={{ color: '#757575', fontSize: '14px' }}>Your money adventure starts here!</p>
        </div>

        {/* Progress */}
        <div style={{ marginBottom: '28px' }}>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '6px' }}>
            {[1, 2, 3, 4].map((s) => (
              <div key={s} style={{
                flex: 1, height: '8px', borderRadius: '999px',
                background: s <= step ? (s < step ? '#32CD32' : '#4169E1') : '#E0E0E0',
                transition: 'background 0.3s ease',
              }} />
            ))}
          </div>
          <p style={{ textAlign: 'center', fontSize: '12px', color: '#9E9E9E', fontWeight: 600 }}>Step {step} of 4</p>
        </div>

        {/* Steps */}
        <div style={{ minHeight: '320px' }}>
          {step === 1 && (
            <div>
              <h2 className="font-display" style={{ fontSize: '20px', fontWeight: 700, color: '#2D2D2D', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <IconTarget size={20} style={{ color: '#4169E1' }} />
                Pick your career!
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                {JOBS.map((j) => (
                  <button key={j} type="button" onClick={() => setJob(j)} style={card(job === j)}>
                    {(() => { const IconComp = JOB_ICONS[j] || IconBriefcase; return <IconComp size={22} style={{ color: '#4169E1', flexShrink: 0 }} />; })()}
                    <span>{j}</span>
                    {job === j && <span style={{ marginLeft: 'auto', color: '#32CD32', fontSize: '18px' }}>✓</span>}
                  </button>
                ))}
              </div>
            </div>
          )}
          {step === 2 && (
            <div>
              <h2 className="font-display" style={{ fontSize: '20px', fontWeight: 700, color: '#2D2D2D', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <IconWealth size={20} style={{ color: '#32CD32' }} />
                What&apos;s your money goal?
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {FINANCIAL_GOALS.map((g) => (
                  <button key={g} type="button" onClick={() => setFinancialGoal(g)} style={card(financialGoal === g)}>
                    {(() => { const IconComp = GOAL_ICONS[g] || IconTarget; return <IconComp size={22} style={{ color: '#4169E1', flexShrink: 0 }} />; })()}
                    <span>{g}</span>
                    {financialGoal === g && <span style={{ marginLeft: 'auto', color: '#32CD32', fontSize: '18px' }}>✓</span>}
                  </button>
                ))}
              </div>
            </div>
          )}
          {step === 3 && (
            <div>
              <h2 className="font-display" style={{ fontSize: '20px', fontWeight: 700, color: '#2D2D2D', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <IconHouse size={20} style={{ color: '#4169E1' }} />
                Where will you live?
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {HOUSE_TYPES.map((h) => (
                  <button key={h} type="button" onClick={() => setHouseType(h)} style={card(houseType === h)}>
                    <IconHouse size={22} style={{ color: '#4169E1', flexShrink: 0 }} />
                    <span>{h}</span>
                    {houseType === h && <span style={{ marginLeft: 'auto', color: '#32CD32', fontSize: '18px' }}>✓</span>}
                  </button>
                ))}
              </div>
            </div>
          )}
          {step === 4 && (
            <div>
              <h2 className="font-display" style={{ fontSize: '20px', fontWeight: 700, color: '#2D2D2D', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <IconScale size={20} style={{ color: '#4169E1' }} />
                How risky are you?
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {RISK_TOLERANCES.map((r) => (
                  <button key={r} type="button" onClick={() => setRiskTolerance(r)} style={card(riskTolerance === r)}>
                    {r === 'Conservative' ? <IconTurtle size={22} style={{ color: '#4169E1', flexShrink: 0 }} /> : r === 'Moderate' ? <IconPerson size={22} style={{ color: '#4169E1', flexShrink: 0 }} /> : <IconRocket size={22} style={{ color: '#4169E1', flexShrink: 0 }} />}
                    <div>
                      <div style={{ fontWeight: 700 }}>{r}</div>
                      <div style={{ fontSize: '12px', color: '#757575', fontWeight: 400 }}>
                        {r === 'Conservative' && 'Slow and steady wins the race'}
                        {r === 'Moderate' && 'A nice balance of risk & reward'}
                        {r === 'Aggressive' && 'Go big or go home!'}
                      </div>
                    </div>
                    {riskTolerance === r && <span style={{ marginLeft: 'auto', color: '#32CD32', fontSize: '18px' }}>✓</span>}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Nav */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '28px', paddingTop: '20px', borderTop: '1px solid #E0E0E0' }}>
          <button type="button" onClick={goBack} disabled={step === 1} style={{
            padding: '10px 24px', borderRadius: '12px', fontSize: '14px', fontWeight: 700,
            border: '1px solid #E0E0E0', color: '#757575', background: '#F0F0F0',
            cursor: step === 1 ? 'not-allowed' : 'pointer', opacity: step === 1 ? 0.3 : 1,
          }}>
            ← Back
          </button>
          <button type="button" onClick={goNext} disabled={!canGoNext()} style={{
            padding: '10px 28px', borderRadius: '12px', fontSize: '14px', fontWeight: 700,
            background: canGoNext() ? '#4169E1' : '#E0E0E0', color: canGoNext() ? '#FFFFFF' : '#9E9E9E',
            border: 'none', cursor: canGoNext() ? 'pointer' : 'not-allowed',
            boxShadow: canGoNext() ? '0 4px 14px rgba(65,105,225,0.35)' : 'none',
          }}>
            {step === 4 ? (
            <>
              <IconRocket size={16} style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '6px' }} />
              Start Game!
            </>
          ) : 'Next →'}
          </button>
        </div>
      </div>
    </div>
  );
}
