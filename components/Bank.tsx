'use client';

import { useState } from 'react';
import { useGameStore } from '@/store/gameStore';
import { IconBank, IconWealth, IconClipboard } from './Icons';

export default function Bank() {
  const { stats, bankAccount, depositSavings, withdrawSavings, takeLoan } = useGameStore();
  const [depositAmount, setDepositAmount] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [loanAmount, setLoanAmount] = useState('');

  const dailyInterest = bankAccount.savings * 0.001;
  const monthlyInterest = bankAccount.savings * 0.03;

  const handleDeposit = () => {
    const amount = parseFloat(depositAmount);
    if (amount > 0 && amount <= stats.wealth) { depositSavings(amount); setDepositAmount(''); }
  };
  const handleWithdraw = () => {
    const amount = parseFloat(withdrawAmount);
    if (amount > 0 && amount <= bankAccount.savings) { withdrawSavings(amount); setWithdrawAmount(''); }
  };
  const handleTakeLoan = () => {
    const amount = parseFloat(loanAmount);
    if (amount > 0 && amount <= 10000) { takeLoan(amount); setLoanAmount(''); }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Summary */}
      <div className="panel" style={{ padding: '24px' }}>
        <h2 className="font-display" style={{ fontSize: '22px', fontWeight: 700, color: '#2D2D2D', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <IconBank size={22} style={{ color: '#4169E1' }} />
          Bank Account
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
          {[
            { label: 'Savings', val: `$${bankAccount.savings.toFixed(2)}`, color: '#32CD32' },
            { label: 'Daily Interest', val: `+$${dailyInterest.toFixed(2)}`, color: '#FFD700' },
            { label: 'Cash on Hand', val: `$${stats.wealth.toFixed(2)}`, color: '#4169E1' },
          ].map(item => (
            <div key={item.label}>
              <div style={{ fontSize: '10px', color: '#9E9E9E', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px', fontWeight: 700 }}>{item.label}</div>
              <div style={{ fontSize: '22px', fontWeight: 800, color: item.color }}>{item.val}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: '16px', background: '#E8F5E9', border: '1px solid #C8E6C9', borderRadius: '12px', padding: '12px' }}>
          <div style={{ fontSize: '11px', color: '#757575', fontWeight: 600 }}>Monthly Interest Estimate</div>
          <div style={{ fontSize: '14px', fontWeight: 800, color: '#2E7D32' }}>+${monthlyInterest.toFixed(2)}/month</div>
        </div>
      </div>

      {/* Savings */}
      <div className="panel" style={{ padding: '24px' }}>
        <h3 className="font-display" style={{ fontSize: '16px', fontWeight: 700, color: '#2D2D2D', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <IconWealth size={16} style={{ color: '#32CD32' }} />
          Savings Account
        </h3>
        <p style={{ fontSize: '12px', color: '#757575', marginBottom: '16px' }}>Earn 0.1% daily interest (3% monthly).</p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '12px', color: '#757575', marginBottom: '6px', fontWeight: 600 }}>Deposit</label>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input type="number" value={depositAmount} onChange={(e) => setDepositAmount(e.target.value)} placeholder="0.00" className="input" style={{ flex: 1 }} />
              <button onClick={handleDeposit} disabled={!depositAmount || parseFloat(depositAmount) <= 0 || parseFloat(depositAmount) > stats.wealth} className="btn-success">Deposit</button>
            </div>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '12px', color: '#757575', marginBottom: '6px', fontWeight: 600 }}>Withdraw</label>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input type="number" value={withdrawAmount} onChange={(e) => setWithdrawAmount(e.target.value)} placeholder="0.00" className="input" style={{ flex: 1 }} />
              <button onClick={handleWithdraw} disabled={!withdrawAmount || parseFloat(withdrawAmount) <= 0 || parseFloat(withdrawAmount) > bankAccount.savings} className="btn-danger">Withdraw</button>
            </div>
          </div>
        </div>
      </div>

      {/* Loans */}
      <div className="panel" style={{ padding: '24px' }}>
        <h3 className="font-display" style={{ fontSize: '16px', fontWeight: 700, color: '#2D2D2D', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <IconClipboard size={16} style={{ color: '#4169E1' }} />
          Loans
        </h3>
        <p style={{ fontSize: '12px', color: '#757575', marginBottom: '16px' }}>Borrow up to $10,000 at 5% monthly interest. Repay in 30 days.</p>
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', fontSize: '12px', color: '#757575', marginBottom: '6px', fontWeight: 600 }}>Loan Amount (max $10,000)</label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input type="number" value={loanAmount} onChange={(e) => setLoanAmount(e.target.value)} placeholder="0.00" max="10000" className="input" style={{ flex: 1 }} />
            <button onClick={handleTakeLoan} disabled={!loanAmount || parseFloat(loanAmount) <= 0 || parseFloat(loanAmount) > 10000} className="btn-primary">Take Loan</button>
          </div>
          {loanAmount && <p style={{ fontSize: '12px', color: '#757575', marginTop: '8px' }}>Repay ${(parseFloat(loanAmount) * 1.05).toFixed(2)} in 30 days</p>}
        </div>

        {bankAccount.loans.length > 0 && (
          <div style={{ marginTop: '16px' }}>
            <h4 style={{ fontSize: '11px', fontWeight: 700, color: '#9E9E9E', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>Active Loans</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {bankAccount.loans.map(loan => (
                <div key={loan.id} style={{
                  background: '#FFFDE7', border: '1px solid #FFF9C4', borderRadius: '12px',
                  padding: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '14px', color: '#F9A825' }}>${loan.amount.toFixed(2)}</div>
                    <div style={{ fontSize: '10px', color: '#9E9E9E' }}>{loan.daysRemaining} days left</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: 700, fontSize: '14px', color: '#C62828' }}>
                      Repay: ${(loan.amount * (1 + loan.interestRate)).toFixed(2)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
