'use client';

const iconStyle = { width: '1em', height: '1em', display: 'inline-block', verticalAlign: 'middle' };

export function IconDashboard({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

export type IconProps = { size?: number; style?: React.CSSProperties };

export function IconNewspaper({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
      <path d="M8 8h8M8 12h8M8 16h4" />
    </svg>
  );
}

export function IconStocks({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <polyline points="22 6 13.5 14.5 8.5 9.5 2 16" />
      <polyline points="16 6 22 6 22 12" />
    </svg>
  );
}

export function IconLearn({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}

export function IconBank({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <rect x="2" y="4" width="20" height="4" rx="1" />
      <path d="M12 4v16M4 8v12M20 8v12M4 12h16" />
    </svg>
  );
}

export function IconShop({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  );
}

export function IconTrophy({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <path d="M4 4h16v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4z" />
      <path d="M8 8v8a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V8" />
      <path d="M8 8h8M8 12h8M8 16h8" />
      <path d="M12 20v2M8 22h8" />
      <path d="M12 4v2M8 6h8" />
    </svg>
  );
}

export function IconMedal({ rank, size = 18, style }: { rank: 1 | 2 | 3; size?: number; style?: React.CSSProperties }) {
  const colors: Record<1 | 2 | 3, string> = { 1: '#F9A825', 2: '#757575', 3: '#E64A19' };
  const c = colors[rank];
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <circle cx="12" cy="10" r="6" />
      <path d="M12 16v4M9 20h6" />
      <path d="M8 6l2-3 2 3 2-3" />
    </svg>
  );
}

export function IconStar({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

export function IconChart({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M7 14v4M12 10v8M17 6v12" />
    </svg>
  );
}

export function IconLock({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

export function IconWealth({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  );
}

export function IconHappiness({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <circle cx="12" cy="12" r="10" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2" />
      <line x1="9" y1="9" x2="9.01" y2="9" />
      <line x1="15" y1="9" x2="15.01" y2="9" />
    </svg>
  );
}

export function IconKnowledge({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <path d="M12 2a10 10 0 1 0 10 10" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}

export function IconTarget({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}

export function IconHouse({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

export function IconLightbulb({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <path d="M9 18h6M10 22h4M15 8a3 3 0 0 0-6 0c0 2 3 3 3 3v6M12 2v2" />
      <path d="M12 2a7 7 0 0 1 7 7c0 2.38-1.19 4.47-3 5.74V17a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-2.26C6.19 13.47 5 11.38 5 9a7 7 0 0 1 7-7z" />
    </svg>
  );
}

export function IconWarning({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

export function IconCelebrate({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      <path d="M12 6v6l4 2" />
      <path d="M12 2a10 10 0 1 0 10 10" />
    </svg>
  );
}

export function IconSleep({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <path d="M12 3v6M12 12v6M12 3a6 6 0 0 0 0 12M12 12a6 6 0 0 0 0-6" />
    </svg>
  );
}

export function IconThumbsUp({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
    </svg>
  );
}

export function IconSad({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <circle cx="12" cy="12" r="10" />
      <path d="M16 16s-1.5-2-4-2-4 2-4 2" />
      <line x1="9" y1="9" x2="9.01" y2="9" />
      <line x1="15" y1="9" x2="15.01" y2="9" />
    </svg>
  );
}

export function IconRocket({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </svg>
  );
}

export function IconClipboard({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <rect x="8" y="2" width="8" height="4" rx="1" />
      <path d="M9 12h6M9 16h6" />
    </svg>
  );
}

export function IconCar({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <path d="M4 17h16v2H4zM5 12l2-4h10l2 4" />
      <path d="M5 12v5h14v-5" />
    </svg>
  );
}

export function IconShirt({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a2 2 0 0 0 2 1.64h14.28a2 2 0 0 0 2-1.64l.58-3.47a2 2 0 0 0-1.34-2.23z" />
      <path d="M8 2v4M16 2v4M4 12h16" />
    </svg>
  );
}

export function IconPlane({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
    </svg>
  );
}

export function IconGift({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <rect x="3" y="8" width="18" height="4" rx="1" />
      <path d="M12 8v13M4 12v9a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-9" />
      <path d="M12 8a2 2 0 0 0 2-2 2 2 0 0 0-4 0 2 2 0 0 0 2 2z" />
      <path d="M12 8a2 2 0 0 1-2-2 2 2 0 0 1 4 0 2 2 0 0 1-2 2z" />
    </svg>
  );
}

export function IconBriefcase({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}

export function IconBuilding({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <rect x="4" y="2" width="16" height="20" rx="2" />
      <path d="M9 6h6M9 10h6M9 14h6M9 18h6" />
    </svg>
  );
}

export function IconPalmTree({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <path d="M13 2v8" />
      <path d="M8 10c-2 0-4 2-4 2s2 2 4 2 4-2 4-2-2-2-4-2z" />
      <path d="M18 10c-2 0-4 2-4 2s2 2 4 2 4-2 4-2-2-2-4-2z" />
      <path d="M13 2c-2 0-4 2-4 2s2 2 4 2 4-2 4-2-2-2-4-2z" />
      <path d="M13 10v12" />
    </svg>
  );
}

export function IconScale({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
      <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
      <path d="M7 21h10" />
      <path d="M12 3v18" />
      <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
    </svg>
  );
}

export function IconTurtle({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <path d="M12 10a2 2 0 0 1 2 2v2" />
      <path d="M12 14a2 2 0 0 0 2-2" />
      <path d="M12 2a7 7 0 0 0-7 7c0 2.38 1.19 4.47 3 5.74V17a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-2.26c1.81-1.27 3-3.36 3-5.74a7 7 0 0 0-7-7z" />
    </svg>
  );
}

export function IconPerson({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <circle cx="12" cy="8" r="4" />
      <path d="M20 21a8 8 0 0 0-16 0" />
    </svg>
  );
}

export function IconMoney({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M12 8v8M8 12h8" />
    </svg>
  );
}

export function IconShield({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

export function IconTrendDown({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
      <polyline points="16 17 22 17 22 11" />
    </svg>
  );
}

export function IconEgg({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <path d="M12 2c-5 0-8 6-8 12a8 8 0 0 0 16 0c0-6-3-12-8-12z" />
    </svg>
  );
}

export function IconRefresh({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  );
}

export function IconCard({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <rect x="2" y="4" width="20" height="14" rx="2" />
      <path d="M2 10h20" />
    </svg>
  );
}

export function IconReceipt({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <path d="M4 2v20l2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2V2l-2 2-2-2-2 2-2-2-2 2-2-2z" />
      <path d="M8 8h8M8 12h8M8 16h4" />
    </svg>
  );
}

export function IconLandmark({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <line x1="3" y1="21" x2="21" y2="21" />
      <line x1="3" y1="10" x2="21" y2="10" />
      <line x1="5" y1="6" x2="5" y2="10" />
      <line x1="9" y1="6" x2="9" y2="10" />
      <line x1="13" y1="6" x2="13" y2="10" />
      <line x1="17" y1="6" x2="17" y2="10" />
      <line x1="21" y1="6" x2="21" y2="10" />
      <line x1="7" y1="2" x2="7" y2="6" />
      <line x1="17" y1="2" x2="17" y2="6" />
      <path d="M12 2v20" />
    </svg>
  );
}

export function IconConstruction({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <rect x="2" y="6" width="20" height="8" rx="1" />
      <path d="M17 14v7M7 14v7M17 3v3M7 3v3M10 14v7M14 14v7" />
    </svg>
  );
}

export function IconCrown({ size = 18, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, width: size, height: size, ...style }}>
      <path d="M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7z" />
      <path d="M2 4h20" />
    </svg>
  );
}

// Lesson icon mapping
export const LESSON_ICONS: Record<string, React.ComponentType<IconProps>> = {
  money: IconWealth,
  chart: IconChart,
  trendUp: IconStocks,
  shield: IconShield,
  trendDown: IconTrendDown,
  egg: IconEgg,
  refresh: IconRefresh,
  scale: IconScale,
  bank: IconBank,
  card: IconCard,
  house: IconHouse,
  receipt: IconReceipt,
  landmark: IconLandmark,
  construction: IconConstruction,
  knowledge: IconKnowledge,
  crown: IconCrown,
};
