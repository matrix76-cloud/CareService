// 정찰 가격표 (VAT 포함) — docs/03_가격정책.md
// 매니저는 가격을 못 정함. 등급×회차로 가격 고정.
export const GRADES = {
  basic: {
    key: 'basic',
    name: '기본형',
    desc: '경증·외래·단순진료',
    hours: 2,
    options: [
      { sessions: 3, total: 135000 },
      { sessions: 5, total: 215000 },
    ],
  },
  standard: {
    key: 'standard',
    name: '표준형',
    desc: '일반 진료 동행',
    hours: 3,
    options: [
      { sessions: 3, total: 186000 },
      { sessions: 4, total: 244000 },
      { sessions: 5, total: 295000 },
    ],
  },
  dialysis: {
    key: 'dialysis',
    name: '투석·장기치료',
    desc: '주 3회 이용',
    hours: 5,
    options: [
      { sessions: 12, total: 1140000 },
    ],
  },
};

// ── 정찰 요금제 (단건 시간제, 고정 — 이용자가 조절 불가) ── 2026-06-15 확정
export const PLANS = [
  { key: 'short', name: '단기형', hours: 1, price: 33000, desc: ['예외적 단기 동행 (접수 / 약 수령 등)'] },
  { key: 'basic', name: '기본형', hours: 2, price: 49000, desc: ['경증·외래·단순 진료용', '일반 진료 및 검사 동행'] },
  { key: 'standard', name: '표준형', hours: 3, price: 66000, featured: true, ribbon: '가장 많이 선택한 대표 요금제',
    desc: ['접수·수납·진료 내용 정리', '보호자 전달', '병원동행 기본서비스'] },
  { key: 'extended', name: '확장형', hours: 5, price: 99000, desc: ['장시간 검사·촬영·진료 동행', '중간에 끊기지 않는 연속 동행'] },
  { key: 'longterm', name: '장기·투석형', hours: 9, price: 176000, desc: ['반복적·하루 단위 동행'] },
];
export const HOURLY_BASE = 22000; // 표준 시간당 (3시간 66,000원 기준)
export const PRICING_NOTES = {
  base: '3시간 66,000원 (시간당 22,000원)',
  cancel: ['예약 24시간 전까지 : 취소·변경 수수료 없음', '예약 18시간 ~ 24시간 이내 : 10,000원'],
  overtime: ['서비스 시간 초과 시 : 30분 단위 11,000원 (VAT 포함)', '야간(19시 ~ 익일 08시) 이용 : 요금의 30% 할증'],
};

// 플랫폼 중개 수수료율 (의뢰자가 낸 정찰가에서 차감)
export const FEE_RATE = 0.05; // 5%

export const perSession = (total, sessions) => Math.round(total / sessions);

// 수수료 분배 계산 — 매니저 고정(멤버십 단위 1인) 기준 총액에 적용
export function calcSettlement(total) {
  const platformFee = Math.round(total * FEE_RATE);
  const managerPayout = total - platformFee;
  return { total, feeRate: FEE_RATE, platformFee, managerPayout };
}

export const won = (n) => n.toLocaleString('ko-KR') + '원';
