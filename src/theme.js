// CareService 디자인 토큰 — 포인트 컬러 오렌지(PC 랜딩과 통일, #F47920)
export const theme = {
  color: {
    primary: '#F47920',   // 메인 CTA·가격·활성탭
    primaryDark: '#E86A10',
    primaryLight: '#FFF1E6', // 칩·활성 배경·뱃지
    primaryPale: '#FFF8F0',  // 섹션 배경
    textStrong: '#222222',
    textBody: '#666666',
    textSub: '#999999',
    line: '#EEEEEE',
    base: '#FFFFFF',
    bg: '#FAFAFB',
    star: '#FFB23E',
  },
  radius: { sm: '8px', md: '12px', lg: '16px', pill: '999px' },
  shadow: {
    card: '0 2px 10px rgba(0,0,0,0.05)',
    float: '0 4px 16px rgba(244,121,32,0.25)',
  },
  // 시니어 고려: 본문 16px+, 터치 48px+
  font: { sm: '13px', base: '15px', md: '16px', lg: '18px', xl: '22px', xxl: '26px' },
  maxWidth: '480px', // 모바일 우선 컨테이너
};
