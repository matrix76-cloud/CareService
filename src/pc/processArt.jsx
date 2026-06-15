// 서비스 이용 절차 6단계 — 플랫 벡터 일러스트 (선 없이 면, 사물 중심)
// 팔레트: 오렌지/앰버 #F5A623(메인) · 크림/베이지 #F0EBE0 · 옅은 회색
// 카드 배경이 흰색이라 '흰색'은 컬러 면 위에서만 사용(배경 직접 위에는 회색/크림).
const O = '#F5A623';   // 메인 오렌지/앰버
const OD = '#E08C16';  // 진한 오렌지(음영)
const OL = '#FCE3B8';  // 옅은 살구
const CR = '#F0EBE0';  // 크림/베이지
const CRD = '#E0D6C2'; // 진한 베이지
const GR = '#E4E7EA';  // 옅은 회색(화면/입력칸)
const GRD = '#CDD2D7'; // 회색(디테일)
const W = '#FFFFFF';

// scale 1.32로 그림을 중앙 기준 확대 → viewBox를 꽉 채워 휑해 보이지 않게
const Svg = ({ children }) => (
  <svg viewBox="0 0 100 100" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <g transform="translate(50 50) scale(1.32) translate(-50 -50)">{children}</g>
  </svg>
);

// 사람 실루엣(컬러 원 위, 흰색)
const Person = ({ cx, cy, r = 3.6, c = W }) => (
  <>
    <circle cx={cx} cy={cy - 2.6} r={r} fill={c} />
    <path d={`M${cx - r * 1.8} ${cy + 5.5}a${r * 1.8} ${r * 1.8} 0 0 1 ${r * 3.6} 0z`} fill={c} />
  </>
);

// 1. 회원가입 — 프로필 자리가 있는 ID 카드 + 플러스 배지
export const ArtSignup = () => (
  <Svg>
    <rect x="17" y="29" width="62" height="45" rx="9" fill={CR} />
    <circle cx="37" cy="46" r="10.5" fill={O} />
    <Person cx={37} cy={45} />
    <rect x="52" y="40" width="20" height="4.4" rx="2.2" fill={GRD} />
    <rect x="52" y="49" width="14" height="4.4" rx="2.2" fill={GRD} />
    <rect x="25" y="63" width="46" height="4.6" rx="2.3" fill={CRD} />
    <circle cx="73" cy="31" r="11" fill={O} />
    <rect x="71.5" y="25.5" width="3" height="11" rx="1.5" fill={W} />
    <rect x="67.5" y="29.5" width="11" height="3" rx="1.5" fill={W} />
  </Svg>
);

// 2. 로그인 — 둥근 자물쇠 + 입력창(아이디·비밀번호)
export const ArtLogin = () => (
  <Svg>
    <rect x="20" y="20" width="60" height="60" rx="12" fill={CR} />
    <path d="M42 41v-4a8 8 0 0 1 16 0v4" fill="none" stroke={O} strokeWidth="4.6" strokeLinecap="round" />
    <rect x="37" y="40" width="26" height="19" rx="5" fill={O} />
    <circle cx="50" cy="47.5" r="3" fill={W} />
    <rect x="48.7" y="47.5" width="2.6" height="6" rx="1.3" fill={W} />
    <rect x="30" y="64" width="40" height="6.5" rx="3.25" fill={GR} />
    <rect x="30" y="72.5" width="40" height="6.5" rx="3.25" fill={GR} />
    <circle cx="35" cy="67.2" r="1.5" fill={GRD} />
    <circle cx="35" cy="75.7" r="1.5" fill={GRD} />
  </Svg>
);

// 3. 병원동행 신청 — 달력 + 체크 + 작은 시계 + 병원 십자
export const ArtApply = () => (
  <Svg>
    <rect x="18" y="28" width="55" height="49" rx="8" fill={CR} />
    <path d="M18 42v-6a8 8 0 0 1 8-8h39a8 8 0 0 1 8 8v6z" fill={O} />
    <rect x="30" y="23" width="4" height="11" rx="2" fill={OD} />
    <rect x="57" y="23" width="4" height="11" rx="2" fill={OD} />
    {/* 날짜 점들 */}
    <rect x="26" y="48" width="6" height="6" rx="2" fill={GRD} />
    <rect x="37" y="48" width="6" height="6" rx="2" fill={GRD} />
    <rect x="48" y="48" width="6" height="6" rx="2" fill={GRD} />
    {/* 병원 십자 셀 */}
    <rect x="59" y="48" width="6" height="6" rx="2" fill={OL} />
    <rect x="61.3" y="49" width="1.4" height="4" rx="0.7" fill={O} />
    <rect x="60" y="50.3" width="4" height="1.4" rx="0.7" fill={O} />
    {/* 선택된 날짜 체크 */}
    <path d="M28 64l5 5 10-11" fill="none" stroke={O} strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
    {/* 작은 시계 */}
    <circle cx="71" cy="69" r="11" fill={O} />
    <circle cx="71" cy="69" r="7.6" fill={W} />
    <rect x="70" y="63.5" width="2" height="6" rx="1" fill={O} />
    <rect x="71" y="68" width="5" height="2" rx="1" fill={O} />
  </Svg>
);

// 4. 매니저 지원·선택 — 자격증 배지 + 여러 프로필 카드 중 선택
export const ArtManager = () => (
  <Svg>
    <rect x="18" y="38" width="28" height="38" rx="6" fill={CRD} transform="rotate(-8 32 57)" />
    <rect x="54" y="38" width="28" height="38" rx="6" fill={CRD} transform="rotate(8 68 57)" />
    <rect x="34" y="26" width="32" height="46" rx="8" fill={CR} />
    <circle cx="50" cy="43" r="9" fill={O} />
    <Person cx={50} cy={42} r={3.1} />
    <rect x="41" y="56" width="18" height="3.6" rx="1.8" fill={GRD} />
    <rect x="44" y="63" width="12" height="3.6" rx="1.8" fill={GRD} />
    <circle cx="68" cy="65" r="12" fill={O} />
    <path d="M62.5 65l3.6 3.6 7-7.4" fill="none" stroke={W} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

// 5. 결제 — 둥근 신용카드 + 스마트폰
export const ArtPayment = () => (
  <Svg>
    <rect x="18" y="22" width="34" height="56" rx="8" fill={CR} />
    <rect x="23" y="30" width="24" height="36" rx="3" fill={GR} />
    <circle cx="35" cy="71.5" r="2.4" fill={CRD} />
    <g transform="rotate(-14 64 58)">
      <rect x="42" y="45" width="48" height="31" rx="6" fill={O} />
      <rect x="42" y="53" width="48" height="6.5" fill={OD} />
      <rect x="48" y="64" width="13" height="8.5" rx="2" fill={OL} />
      <rect x="65" y="66" width="18" height="4" rx="2" fill={OL} />
    </g>
  </Svg>
);

// 6. 동행 후 알림톡 — 스마트폰 + 알림 벨 + 말풍선
export const ArtAlert = () => (
  <Svg>
    <rect x="27" y="20" width="46" height="60" rx="11" fill={CR} />
    <rect x="32" y="28" width="36" height="44" rx="4" fill={GR} />
    <path d="M37 35h21a4.5 4.5 0 0 1 4.5 4.5v4a4.5 4.5 0 0 1-4.5 4.5h-9l-6 4.5v-4.5a4.5 4.5 0 0 1-.5-8.5z" fill={O} />
    <rect x="37" y="54" width="19" height="11" rx="5" fill={GRD} />
    <circle cx="69" cy="27" r="12" fill={O} />
    <path d="M69 20.5a4.6 4.6 0 0 0-4.6 4.6v3.2l-1.7 2.2a.9.9 0 0 0 .7 1.5h11.2a.9.9 0 0 0 .7-1.5l-1.7-2.2v-3.2A4.6 4.6 0 0 0 69 20.5z" fill={W} />
    <circle cx="69" cy="33.4" r="1.7" fill={W} />
    <circle cx="76.5" cy="20" r="3" fill="#E5484D" />
  </Svg>
);

// ── About 섹션('이렇게 다릅니다') 3종 ──

// 정찰제 고정 요금 — 가격표 태그 + 코인(₩)
export const ArtPrice = () => (
  <Svg>
    <g transform="rotate(-18 54 36)">
      <path d="M40 20h22a5 5 0 0 1 5 5v22a5 5 0 0 1-1.46 3.54l-17 17a5 5 0 0 1-7.08 0l-18.5-18.5a5 5 0 0 1 0-7.08l13.5-13.5A5 5 0 0 1 40 20z" fill={CR} />
      <circle cx="49" cy="31" r="4.6" fill={W} />
      <circle cx="49" cy="31" r="2.2" fill={CRD} />
    </g>
    <circle cx="56" cy="66" r="17" fill={O} />
    <circle cx="56" cy="66" r="12.5" fill={OD} />
    <rect x="51" y="59.5" width="2.4" height="13" rx="1.2" fill={W} />
    <rect x="58.6" y="59.5" width="2.4" height="13" rx="1.2" fill={W} />
    <rect x="49" y="62.8" width="14" height="2.3" rx="1.15" fill={W} />
    <rect x="49" y="66.8" width="14" height="2.3" rx="1.15" fill={W} />
  </Svg>
);

// 자격증 + 심사 매니저 — 방패 + 체크
export const ArtShield = () => (
  <Svg>
    <path d="M50 15l29 10.5v22.5c0 18.5-14.5 29-29 35-14.5-6-29-16.5-29-35V25.5z" fill={CR} />
    <path d="M50 23l21.5 7.8v16.7c0 13.8-10.8 21.5-21.5 26-10.7-4.5-21.5-12.2-21.5-26V30.8z" fill={O} />
    <path d="M39.5 49l7 7 14.5-15.5" fill="none" stroke={W} strokeWidth="5.6" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

// 자유로운 매칭 — 두 프로필 + 하트 배지
export const ArtMatch = () => (
  <Svg>
    <circle cx="32" cy="46" r="16" fill={O} />
    <Person cx={32} cy={45} r={5} />
    <circle cx="68" cy="46" r="16" fill={CR} />
    <Person cx={68} cy={45} r={5} c={CRD} />
    <circle cx="50" cy="62" r="12" fill={OD} />
    <path d="M50 58.5c-2.2-2.8-6.2-2-6.2 1.1 0 2.4 3.2 4.3 6.2 6.6 3-2.3 6.2-4.2 6.2-6.6 0-3.1-4-3.9-6.2-1.1z" fill={W} />
  </Svg>
);

export const PROCESS_ART = {
  1: ArtSignup,
  2: ArtLogin,
  3: ArtApply,
  4: ArtManager,
  5: ArtPayment,
  6: ArtAlert,
};
