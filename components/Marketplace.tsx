'use client';

import { useState } from 'react';
import { useGameStore } from '@/store/gameStore';
import { IconShop, IconWealth, IconHouse, IconCar, IconShirt, IconPlane, IconGift, IconHappiness, type IconProps } from './Icons';

const CATEGORY_ICONS: Record<string, React.ComponentType<IconProps>> = {
  housing: IconHouse, car: IconCar, fashion: IconShirt, experience: IconPlane, collectible: IconGift,
};

export default function Marketplace() {
  const { marketplaceItems, stats, purchaseItem } = useGameStore();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = Array.from(new Set(marketplaceItems.map(item => item.category)));
  const filteredItems = selectedCategory
    ? marketplaceItems.filter(item => item.category === selectedCategory)
    : marketplaceItems;

  const handlePurchase = (itemId: string) => {
    if (window.confirm('Are you sure you want to buy this item?')) purchaseItem(itemId);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div className="panel" style={{ padding: '24px' }}>
        <h2 className="font-display" style={{ fontSize: '22px', fontWeight: 700, color: '#2D2D2D', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <IconShop size={22} style={{ color: '#4169E1' }} />
          Marketplace
        </h2>
        <p style={{ fontSize: '13px', color: '#757575', marginBottom: '8px' }}>Buy items to boost happiness and customize your journey!</p>
        <div style={{ fontSize: '15px', fontWeight: 800, color: '#32CD32', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <IconWealth size={16} style={{ color: '#32CD32' }} />
          Cash: ${stats.wealth.toFixed(2)}
        </div>
      </div>

      {/* Filters */}
      <div className="panel" style={{ padding: '12px 16px' }}>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button onClick={() => setSelectedCategory(null)} style={{
            padding: '6px 14px', borderRadius: '999px', fontSize: '12px', fontWeight: 700, border: 'none', cursor: 'pointer',
            background: selectedCategory === null ? '#4169E1' : '#F0F0F0', color: selectedCategory === null ? '#FFFFFF' : '#757575',
          }}>All</button>
          {categories.map(cat => (
            <button key={cat} onClick={() => setSelectedCategory(cat)} style={{
              padding: '6px 14px', borderRadius: '999px', fontSize: '12px', fontWeight: 700, border: 'none', cursor: 'pointer',
              background: selectedCategory === cat ? '#4169E1' : '#F0F0F0', color: selectedCategory === cat ? '#FFFFFF' : '#757575',
            }}>
              {(() => { const IconComp = CATEGORY_ICONS[cat]; return IconComp ? <><IconComp size={14} style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '4px' }} />{cat.charAt(0).toUpperCase() + cat.slice(1)}</> : cat.charAt(0).toUpperCase() + cat.slice(1); })()}
            </button>
          ))}
        </div>
      </div>

      {/* Items */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
        {filteredItems.map(item => (
          <div key={item.id} className="panel" style={{
            padding: '20px', transition: 'all 0.15s ease',
            border: item.owned ? '2px solid #66BB6A' : '1px solid #E0E0E0',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
              <div>
                <span style={{ display: 'block', marginBottom: '8px' }}>{(() => { const IconComp = CATEGORY_ICONS[item.category]; return IconComp ? <IconComp size={32} style={{ color: '#4169E1' }} /> : null; })()}</span>
                <h3 style={{ fontWeight: 700, fontSize: '14px', color: '#2D2D2D' }}>{item.name}</h3>
              </div>
              {item.owned && (
                <span style={{ padding: '2px 10px', borderRadius: '999px', fontSize: '10px', fontWeight: 700, background: '#E8F5E9', color: '#2E7D32', border: '1px solid #C8E6C9' }}>Owned</span>
              )}
            </div>
            <p style={{ fontSize: '12px', color: '#757575', marginBottom: '12px' }}>{item.description}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <div style={{ fontSize: '18px', fontWeight: 800, color: '#FFD700' }}>${item.price.toFixed(2)}</div>
              <div style={{ fontSize: '12px', fontWeight: 600, color: '#32CD32', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <IconHappiness size={12} style={{ color: '#32CD32' }} />
              +{item.happinessBoost}%
            </div>
            </div>
            {!item.owned ? (
              <button onClick={() => handlePurchase(item.id)} disabled={item.price > stats.wealth} style={{
                width: '100%', padding: '8px', borderRadius: '10px', fontSize: '13px', fontWeight: 700, border: 'none', cursor: item.price > stats.wealth ? 'not-allowed' : 'pointer',
                background: item.price > stats.wealth ? '#E0E0E0' : '#FFD700', color: item.price > stats.wealth ? '#9E9E9E' : '#2D2D2D',
                opacity: item.price > stats.wealth ? 0.6 : 1, boxShadow: item.price <= stats.wealth ? '0 2px 8px rgba(255,215,0,0.3)' : 'none',
              }}>
                {item.price > stats.wealth ? 'Not Enough Cash' : 'Buy Now!'}
              </button>
            ) : (
              <div style={{ fontSize: '12px', color: '#BDBDBD', textAlign: 'center', padding: '8px' }}>Already Owned ✓</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
