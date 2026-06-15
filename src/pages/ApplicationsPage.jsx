import { useState } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { IoStar } from 'react-icons/io5';
import { Header, Page, Card, PrimaryButton, Stars } from '../components/ui';
import { MOCK_APPLICANTS } from '../domain/mockData';

// 받은 지원 — 정찰제라 가격 동일 → 평점·완료횟수·거리로 비교 후 1명 수락
export default function ApplicationsPage() {
  const nav = useNavigate();
  const [accepted, setAccepted] = useState(null);

  const accept = (a) => {
    if (window.confirm(`${a.name} 님을 수락할까요?\n수락 시 인앱 결제로 이어지고, 이 분이 회차 전부 동행해요(고정).`)) {
      setAccepted(a.id);
      // 결제는 인앱에서만 (직거래 방지). 실제 PG는 추후 연동.
      alert('결제 화면으로 이동합니다.\n(데모: PG 미연동 — 결제 흐름만)');
    }
  };

  return (
    <>
      <Header>받은 지원</Header>
      <Page>
        <ReqInfo>
          <strong>표준형 3시간 · 3회</strong>
          <span>○○대학병원 · 6/20 오전 9:00</span>
        </ReqInfo>
        <Count>지원자 {MOCK_APPLICANTS.length}명</Count>

        {MOCK_APPLICANTS.map((a) => (
          <Applicant key={a.id} $done={accepted && accepted !== a.id}>
            <div className="top">
              <Avatar>{a.name[0]}</Avatar>
              <div className="info">
                <div className="nm">
                  {a.name}
                  <Stars><IoStar /> {a.rating.toFixed(1)}</Stars>
                  <span className="rv"> ({a.reviews})</span>
                </div>
                <div className="meta">완료 {a.completed}회 · {a.distanceKm}km</div>
              </div>
            </div>
            <p className="intro">{a.intro}</p>
            <div className="actions">
              <Ghost onClick={() => nav('/chat')}>채팅</Ghost>
              {accepted === a.id ? (
                <Done>수락됨</Done>
              ) : (
                <PrimaryButton style={{ height: 44, flex: 1 }} disabled={!!accepted} onClick={() => accept(a)}>
                  수락하기
                </PrimaryButton>
              )}
            </div>
          </Applicant>
        ))}
      </Page>
    </>
  );
}

const ReqInfo = styled.div`
  display: flex; flex-direction: column; gap: 3px;
  padding: 14px 16px; margin-bottom: 14px;
  background: ${({ theme }) => theme.color.primaryPale};
  border-radius: ${({ theme }) => theme.radius.md};
  strong { font-size: ${({ theme }) => theme.font.md}; }
  span { font-size: ${({ theme }) => theme.font.sm}; color: ${({ theme }) => theme.color.textSub}; }
`;
const Count = styled.div` font-weight: 700; margin-bottom: 12px; `;
const Applicant = styled(Card)`
  margin-bottom: 12px;
  opacity: ${({ $done }) => ($done ? 0.45 : 1)};
  .top { display: flex; gap: 12px; align-items: center; }
  .info .nm { font-weight: 700; font-size: ${({ theme }) => theme.font.md}; }
  .info .rv { color: ${({ theme }) => theme.color.textSub}; font-size: 13px; font-weight: 500; }
  .info .meta { font-size: 13px; color: ${({ theme }) => theme.color.textBody}; margin-top: 2px; }
  .intro { margin: 12px 0; font-size: ${({ theme }) => theme.font.base}; color: ${({ theme }) => theme.color.textBody}; line-height: 1.5; }
  .actions { display: flex; gap: 10px; }
`;
const Avatar = styled.div`
  width: 48px; height: 48px; border-radius: 50%;
  background: ${({ theme }) => theme.color.primaryLight};
  color: ${({ theme }) => theme.color.primaryDark};
  display: flex; align-items: center; justify-content: center;
  font-weight: 800; font-size: 20px;
`;
const Ghost = styled.button`
  width: 88px; height: 44px; border-radius: ${({ theme }) => theme.radius.md};
  border: 1.5px solid ${({ theme }) => theme.color.line};
  color: ${({ theme }) => theme.color.textBody}; font-weight: 700;
`;
const Done = styled.div`
  flex: 1; height: 44px; display: flex; align-items: center; justify-content: center;
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.color.primaryLight};
  color: ${({ theme }) => theme.color.primaryDark}; font-weight: 700;
`;
