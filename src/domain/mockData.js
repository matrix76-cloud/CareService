// 개발용 더미 데이터 — Firebase 미설정 상태에서 화면 확인용
// 탭1: 워크넷 돌봄 일자리 피드(콜드스타트 유입). 실제론 careworkerJobs API 연동.
export const MOCK_JOBS = [
  { id: 'j1', title: '요양보호사 모집 (방문요양)', org: '○○재가복지센터', region: '서울 강서구', pay: '시급 12,000원', tag: '요양보호사' },
  { id: 'j2', title: '병원 간병 도우미', org: '△△요양병원', region: '서울 양천구', pay: '일급 110,000원', tag: '간병' },
  { id: 'j3', title: '데이케어 케어매니저', org: '햇살데이케어', region: '서울 영등포구', pay: '월 230만원', tag: '사회복지' },
  { id: 'j4', title: '아이돌봄 방문 선생님', org: '아이돌봄지원', region: '서울 구로구', pay: '시급 11,500원', tag: '아이돌봄' },
];

// 탭2: 받은 지원자(아무나 지원). 정찰제라 가격 동일 → 평점·완료횟수·거리로 비교.
export const MOCK_APPLICANTS = [
  { id: 'a1', name: '김순자', rating: 4.9, reviews: 32, completed: 18, distanceKm: 1.2, intro: '정형외과·내과 동행 경험 많아요. 휠체어 가능합니다.' },
  { id: 'a2', name: '이영희', rating: 4.7, reviews: 12, completed: 9, distanceKm: 2.4, intro: '요양보호사 자격 보유. 어르신 모시기 편하게 도와드려요.' },
  { id: 'a3', name: '박미경', rating: 4.8, reviews: 21, completed: 14, distanceKm: 3.1, intro: '투석 동행 다수 경험. 시간 약속 꼭 지킵니다.' },
];

// 감성 갤러리 모자이크 (케어인 스타일). img가 있으면 사진, 없으면 그라데이션+카피.
// 실제 케어 사진을 public/gallery 에 넣고 img 경로만 채우면 교체됨.
// 홈 4카드 — 실사 사진(public/gallery) + 탭 시 이동 경로
export const GALLERY = [
  { id: 'g1', copy: '구해줘 홍여사\n통합돌봄 서비스', img: '/gallery/care-1.jpg', grad: 'linear-gradient(135deg,#F9A05A,#F47920)', to: '/request' },
  { id: 'g2', copy: '서비스 요금제\n바로보기', img: '/gallery/care-2.jpg', grad: 'linear-gradient(135deg,#F6C28B,#EBA15C)', to: '/pricing' },
  { id: 'g3', copy: '병원동행 매니저\n자격증 안내', img: '/gallery/care-3.jpg', grad: 'linear-gradient(135deg,#F4B27A,#E89A55)', to: '/cert' },
  { id: 'g4', copy: '병원, 이동 생활을\n하나로', img: '/gallery/care-4.jpg', grad: 'linear-gradient(135deg,#EE8A3D,#E86A10)', to: '/request' },
];

// 동행신청 정보 — 실시간 신청 피드(케어인 스타일). 형 모델의 '요청 올림' 노출.
export const REQUEST_FEED = [
  { id: 'r1', name: '강**', type: '병원동행', region: '대전광역시 대덕구', target: '85세 / 남', date: '26.06.18', hours: 3 },
  { id: 'r2', name: '곽**', type: '병원동행', region: '남양주시 화도읍', target: '86세 / 여', date: '26.06.12', hours: 2 },
  { id: 'r3', name: '가*********', type: '일상/생활/이동지원', region: '전주시 완산구', target: '26세 / 여', date: '26.05.27', hours: 2 },
  { id: 'r4', name: '이**', type: '병원동행', region: '서울 강서구', target: '78세 / 여', date: '26.06.20', hours: 3 },
];

export const MOCK_CHATS = [
  { id: 'c1', name: '김순자', last: '네 6/20 오전 9시에 병원 입구에서 뵐게요!', time: '오전 10:24', unread: 0 },
  { id: 'c2', name: '이영희', last: '어머님 휠체어는 제가 준비할까요?', time: '어제', unread: 2 },
];

// PC 영상 콘텐츠 카드 (케어인 PC)
export const VIDEOS = [
  { id: 'v1', title: "'병원동행매니저' 직접 뛰는 이유 3가지\n이런 분께 추천드립니다.", grad: 'linear-gradient(135deg,#FFB37A,#F0894B)' },
  { id: 'v2', title: "'병원동행매니저' 돈이 될까?\n수입은 얼마나 될까?", grad: 'linear-gradient(135deg,#AEB6C0,#8A93A0)' },
  { id: 'v3', title: '자격증만으로 막막하죠?\n연수받고 실전 투입까지', grad: 'linear-gradient(135deg,#B96CC0,#8E3F96)' },
];

// 서비스 이용 절차 (구해줘 홍여사 모델 = 신청 → 매니저 지원·선택 → 결제 → 알림톡)
export const PROCESS_STEPS = [
  { n: 1, ic: '🧑‍💼', t: '회원가입', d: '이용자·매니저 유형을\n선택하고 가입합니다.' },
  { n: 2, ic: '🔑', t: '로그인', d: '서비스 이용을 위해\n로그인합니다.' },
  { n: 3, ic: '📝', t: '병원동행 신청', d: '정찰 요금제와 일정을\n선택해 신청합니다.' },
  { n: 4, ic: '🤝', t: '매니저 지원·선택', d: '자격증 보유 매니저가 지원하면\n한 명을 선택합니다.' },
  { n: 5, ic: '💳', t: '결제', d: '정찰 요금을\n앱에서 결제합니다.' },
  { n: 6, ic: '✅', t: '동행 후 알림톡', d: '동행이 끝나면 진료 내용을\n보호자에게 전달합니다.' },
];

// 알림톡 데모 (보호자에게 실시간 공유) — me=매니저 발신
export const CHAT_DEMO = [
  { me: true, text: '보호자님 안녕하세요! 구해줘 홍여사 동행 매니저입니다 😊' },
  { me: false, text: '네, 잘 부탁드려요!' },
  { me: true, text: '오전 9시, 어르신 모시고 병원으로 이동 중입니다.' },
  { me: true, text: '접수 완료했고 곧 진료 들어갑니다.' },
  { me: true, text: '진료 끝났어요. 처방약 수령 후 댁까지 모셔다 드릴게요. 다음 예약은 6/25입니다.' },
  { me: false, text: '실시간으로 알려주셔서 정말 안심돼요. 감사합니다!' },
];

// 병원동행 매니저 자격증 취득 단계 (한국직업능력진흥원 정식 등록 민간자격, 등록번호 2024-005002)
export const CERT_STEPS = [
  { n: '01', t: '응시자격', d: '학력·나이 제한 없이\n누구나 응시 가능' },
  { n: '02', t: '온라인 수강', d: '기출문제 무료 제공\n온라인 강의 수강' },
  { n: '03', t: '온라인 시험', d: '수강 40% + 시험 60%\n100점 중 60점 이상 합격' },
  { n: '04', t: '자격증 발급', d: '한국직업능력진흥원\n정식 등록 자격증 발급' },
];

// PC 협약기관 슬라이드 (자격증 교육 제휴기관)
export const PARTNERS = [
  '새미래 요양보호사교육원', '변동성모 요양보호사교육원', '조우 요양보호사교육원',
  '케어에듀 요양보호사교육원', '굿케어 요양보호사교육원', '한울 요양보호사교육원',
];

export const MY_PROFILE = {
  name: '이행렬', phone: '010-****-1234', verified: true,
  rating: 5.0, reviews: 3,
};
