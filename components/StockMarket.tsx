'use client';

import { useState, useEffect } from 'react';
import { useGameStore } from '@/store/gameStore';
import type { Stock } from '@/types/game';

export default function StockMarket() {
  const { stocks, portfolio, stats, buyStock, sellStock, updateStockPrices } = useGameStore();
  const [selectedStock, setSelectedStock] = useState<string | null>(stocks[0]?.id || null);
  const [shares, setShares] = useState(1);
  const [action, setAction] = useState<'buy' | 'sell'>('buy');

  const selectedStockData = stocks.find(s => s.id === selectedStock);

  const portfolioValue = Object.entries(portfolio).reduce((sum, [id]) => {
    const stock = stocks.find(s => s.id === id);
    return sum + (stock ? stock.price * portfolio[id].shares : 0);
  }, 0);
  const totalInvestment = Object.values(portfolio).reduce((sum, h) => sum + h.avgPrice * h.shares, 0);
  const totalGain = portfolioValue - totalInvestment;
  const totalGainPercent = totalInvestment > 0 ? (totalGain / totalInvestment) * 100 : 0;

  const handleTrade = () => {
    if (!selectedStock) return;
    action === 'buy' ? buyStock(selectedStock, shares) : sellStock(selectedStock, shares);
    setShares(1);
  };

  useEffect(() => {
    if (!selectedStock) return;
    const interval = setInterval(updateStockPrices, 5000);
    return () => clearInterval(interval);
  }, [selectedStock, updateStockPrices]);

  const StockChart = ({ stock }: { stock: Stock | undefined }) => {
    if (!stock?.priceHistory?.length) {
      return (
        <div style={{ height: '200px', borderRadius: '14px', background: '#F0F0F0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9E9E9E', fontSize: '14px' }}>
          No chart data
        </div>
      );
    }
    const prices = stock.priceHistory;
    const maxP = Math.max(...prices);
    const minP = Math.min(...prices);
    const range = maxP - minP || 1;
    const W = 600, H = 200, pad = 30;
    const isUp = stock.changePercent >= 0;
    const color = isUp ? '#32CD32' : '#E53935';

    const pts = prices.map((p, i) => ({
      x: pad + (i / (prices.length - 1)) * (W - pad * 2),
      y: H - pad - ((p - minP) / range) * (H - pad * 2), p,
    }));
    const d = pts.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`).join(' ');
    const fill = `${d} L ${pts[pts.length - 1].x} ${H - pad} L ${pts[0].x} ${H - pad} Z`;

    return (
      <div className="panel" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
          <div>
            <div className="font-display" style={{ fontSize: '20px', fontWeight: 700, color: '#2D2D2D' }}>{stock.symbol}</div>
            <div style={{ fontSize: '12px', color: '#9E9E9E' }}>{stock.name}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '24px', fontWeight: 800, color: isUp ? '#2E7D32' : '#C62828' }}>${stock.price.toFixed(2)}</div>
            <div style={{ fontSize: '12px', fontWeight: 600, color: isUp ? '#32CD32' : '#E53935' }}>
              {isUp ? '+' : ''}{stock.changePercent.toFixed(2)}% ({isUp ? '+' : ''}${stock.change.toFixed(2)})
            </div>
          </div>
        </div>
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} preserveAspectRatio="none">
          {[0, 0.25, 0.5, 0.75, 1].map(r => {
            const y = H - pad - r * (H - pad * 2);
            return <line key={r} x1={pad} y1={y} x2={W - pad} y2={y} stroke="#E0E0E0" strokeWidth="1" />;
          })}
          <path d={fill} fill={color} fillOpacity="0.08" />
          <path d={d} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div style={{ display: 'flex', gap: '20px', marginTop: '10px', fontSize: '12px', color: '#9E9E9E' }}>
          <span>Open <strong style={{ color: '#2D2D2D' }}>${stock.open.toFixed(2)}</strong></span>
          <span>High <strong style={{ color: '#2E7D32' }}>${stock.high.toFixed(2)}</strong></span>
          <span>Low <strong style={{ color: '#C62828' }}>${stock.low.toFixed(2)}</strong></span>
          <span>Vol <strong style={{ color: '#2D2D2D' }}>{stock.volume.toLocaleString()}</strong></span>
        </div>
      </div>
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Portfolio Summary */}
      <div className="panel" style={{ padding: '16px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
          {[
            { label: 'Portfolio Value', val: `$${portfolioValue.toFixed(2)}`, color: '#2D2D2D' },
            { label: 'Total P&L', val: `${totalGain >= 0 ? '+' : ''}$${totalGain.toFixed(2)} (${totalGainPercent >= 0 ? '+' : ''}${totalGainPercent.toFixed(2)}%)`, color: totalGain >= 0 ? '#2E7D32' : '#C62828' },
            { label: 'Available Cash', val: `$${stats.wealth.toFixed(2)}`, color: '#FFD700' },
            { label: 'Positions', val: `${Object.keys(portfolio).length}`, color: '#4169E1' },
          ].map(item => (
            <div key={item.label}>
              <div style={{ fontSize: '10px', color: '#9E9E9E', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px', fontWeight: 700 }}>{item.label}</div>
              <div style={{ fontSize: '18px', fontWeight: 800, color: item.color }}>{item.val}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '16px' }}>
        {/* Watchlist */}
        <div className="panel" style={{ padding: '16px' }}>
          <h3 style={{ fontSize: '11px', fontWeight: 700, color: '#9E9E9E', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px' }}>Watchlist</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '600px', overflowY: 'auto' }}>
            {stocks.map(stock => {
              const holding = portfolio[stock.id];
              const sel = selectedStock === stock.id;
              const up = stock.changePercent >= 0;
              return (
                <button key={stock.id} onClick={() => setSelectedStock(stock.id)} style={{
                  width: '100%', padding: '12px', borderRadius: '12px', textAlign: 'left', border: sel ? '2px solid #4169E1' : '1px solid #E0E0E0',
                  background: sel ? '#E8EAF6' : '#FFFFFF', cursor: 'pointer', transition: 'all 0.15s',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2px' }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '13px', color: '#2D2D2D' }}>{stock.symbol}</div>
                      <div style={{ fontSize: '10px', color: '#9E9E9E' }}>{stock.name}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: 700, fontSize: '13px', color: '#2D2D2D' }}>${stock.price.toFixed(2)}</div>
                      <div style={{ fontSize: '10px', fontWeight: 600, color: up ? '#32CD32' : '#E53935' }}>
                        {up ? '+' : ''}{stock.changePercent.toFixed(2)}%
                      </div>
                    </div>
                  </div>
                  {holding && (
                    <div style={{ marginTop: '6px', paddingTop: '6px', borderTop: '1px solid #E0E0E0', fontSize: '10px' }}>
                      <span style={{ color: '#9E9E9E' }}>{holding.shares} shares</span>
                      <span style={{ marginLeft: '8px', fontWeight: 700, color: (stock.price - holding.avgPrice) >= 0 ? '#32CD32' : '#E53935' }}>
                        {((stock.price - holding.avgPrice) * holding.shares) >= 0 ? '+' : ''}${((stock.price - holding.avgPrice) * holding.shares).toFixed(2)}
                      </span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Chart + Trading */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <StockChart stock={selectedStockData} />
          <div className="panel" style={{ padding: '20px' }}>
            <h3 style={{ fontSize: '11px', fontWeight: 700, color: '#9E9E9E', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '16px' }}>Order Entry</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div>
                <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
                  <button onClick={() => setAction('buy')} style={{
                    flex: 1, padding: '8px', borderRadius: '10px', fontWeight: 700, fontSize: '13px', border: 'none', cursor: 'pointer',
                    background: action === 'buy' ? '#32CD32' : '#F0F0F0', color: action === 'buy' ? '#FFFFFF' : '#757575',
                  }}>Buy</button>
                  <button onClick={() => setAction('sell')} style={{
                    flex: 1, padding: '8px', borderRadius: '10px', fontWeight: 700, fontSize: '13px', border: 'none', cursor: 'pointer',
                    background: action === 'sell' ? '#E53935' : '#F0F0F0', color: action === 'sell' ? '#FFFFFF' : '#757575',
                  }}>Sell</button>
                </div>
                {selectedStockData && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', color: '#757575', marginBottom: '6px', fontWeight: 600 }}>Shares</label>
                      <input type="number" min="1" value={shares} onChange={(e) => setShares(Math.max(1, parseInt(e.target.value) || 1))} className="input" />
                    </div>
                    <div style={{ background: '#F8F9FA', borderRadius: '12px', padding: '12px', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', color: '#757575' }}>
                        <span>Price</span><span style={{ color: '#2D2D2D', fontWeight: 600 }}>${selectedStockData.price.toFixed(2)}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', color: '#757575' }}>
                        <span>Qty</span><span style={{ color: '#2D2D2D', fontWeight: 600 }}>{shares}</span>
                      </div>
                      <div style={{ borderTop: '1px solid #E0E0E0', paddingTop: '8px', display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                        <span style={{ color: '#2D2D2D' }}>Total</span>
                        <span style={{ color: action === 'buy' ? '#2E7D32' : '#C62828' }}>${(selectedStockData.price * shares).toFixed(2)}</span>
                      </div>
                    </div>
                    {action === 'buy' && selectedStockData.price * shares > stats.wealth && (
                      <div style={{ fontSize: '12px', color: '#C62828', background: '#FFEBEE', border: '1px solid #FFCDD2', borderRadius: '10px', padding: '8px 12px' }}>Insufficient funds</div>
                    )}
                    {action === 'sell' && (!portfolio[selectedStockData.id] || portfolio[selectedStockData.id].shares < shares) && (
                      <div style={{ fontSize: '12px', color: '#C62828', background: '#FFEBEE', border: '1px solid #FFCDD2', borderRadius: '10px', padding: '8px 12px' }}>Not enough shares</div>
                    )}
                    <button onClick={handleTrade} disabled={
                      (action === 'buy' && selectedStockData.price * shares > stats.wealth) ||
                      (action === 'sell' && (!portfolio[selectedStockData.id] || portfolio[selectedStockData.id].shares < shares))
                    } className={action === 'buy' ? 'btn-success' : 'btn-danger'} style={{ width: '100%' }}>
                      {action === 'buy' ? 'Buy' : 'Sell'} {shares} {shares === 1 ? 'Share' : 'Shares'}
                    </button>
                  </div>
                )}
              </div>
              <div>
                <h4 style={{ fontSize: '11px', fontWeight: 700, color: '#9E9E9E', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px' }}>Your Positions</h4>
                {Object.keys(portfolio).length === 0 ? (
                  <div style={{ textAlign: 'center', color: '#BDBDBD', padding: '32px 0', fontSize: '13px' }}>No open positions</div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '320px', overflowY: 'auto' }}>
                    {Object.entries(portfolio).map(([stockId, holding]) => {
                      const stock = stocks.find(s => s.id === stockId);
                      if (!stock) return null;
                      const cv = stock.price * holding.shares;
                      const cb = holding.avgPrice * holding.shares;
                      const pnl = cv - cb;
                      const pnlP = (pnl / cb) * 100;
                      return (
                        <div key={stockId} style={{ background: '#F8F9FA', borderRadius: '12px', padding: '12px', border: '1px solid #E0E0E0' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
                            <div>
                              <div style={{ fontWeight: 700, fontSize: '13px', color: '#2D2D2D' }}>{stock.symbol}</div>
                              <div style={{ fontSize: '10px', color: '#9E9E9E' }}>{holding.shares} shares</div>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                              <div style={{ fontSize: '13px', fontWeight: 700, color: '#2D2D2D' }}>${stock.price.toFixed(2)}</div>
                              <div style={{ fontSize: '10px', fontWeight: 600, color: pnl >= 0 ? '#32CD32' : '#E53935' }}>
                                {pnl >= 0 ? '+' : ''}${pnl.toFixed(2)} ({pnlP >= 0 ? '+' : ''}{pnlP.toFixed(1)}%)
                              </div>
                            </div>
                          </div>
                          <div style={{ fontSize: '10px', color: '#9E9E9E' }}>Avg: ${holding.avgPrice.toFixed(2)} | Val: ${cv.toFixed(2)}</div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
