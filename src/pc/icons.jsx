// 케어인 랜딩용 라인 아이콘 (SVG, stroke=currentColor)
const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' };

// 로고 심볼 — 오렌지 원 + 흰 사람 (사람을 감싸는 돌봄 심볼)
export const LogoMark = ({ size = 40, color = '#F47920' }) => (
  <svg width={size} height={size} viewBox="0 0 40 40">
    <circle cx="20" cy="20" r="20" fill={color} />
    <circle cx="20" cy="15.5" r="5" fill="#fff" />
    <path d="M9.5 31.5a10.5 10.5 0 0 1 21 0z" fill="#fff" />
  </svg>
);

// 병원동행 — 두 사람(동행)
export const IconCompany = ({ size = 38 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

// 일상케어 — 집 + 하트
export const IconHomeCare = ({ size = 38 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
    <path d="M3 10.5 12 4l9 6.5" />
    <path d="M5 10v9.5h14V10" />
    <path d="M12 17.2c-1.3-1.1-2.6-2-2.6-3.3a1.4 1.4 0 0 1 2.6-.7 1.4 1.4 0 0 1 2.6.7c0 1.3-1.3 2.2-2.6 3.3z" />
  </svg>
);

// 계정
export const IconUser = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

// 햄버거
export const IconMenu = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
    <line x1="3" y1="7" x2="21" y2="7" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="17" x2="21" y2="17" />
  </svg>
);
