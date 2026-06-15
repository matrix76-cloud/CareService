import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { IoChevronBack } from 'react-icons/io5';
import { PLANS, PRICING_NOTES, won } from '../domain/pricing';

// 모바일 요금제 — PC 랜딩 요금제 섹션을 모바일용으로 재구성
export default function PricingPage() {
  const nav = useNavigate();
  return (
    <>
      <Bar>
        <button onClick={() => nav(-1)} aria-label="뒤로"><IoChevronBack /></button>
        <span>서비스 요금</span>
      </Bar>
      <Body>
        <Lead>
          병원동행 · 통합돌봄 <b>서비스 요금</b><br />
          요금은 <b>정찰제로 고정</b>입니다 — 이용자가 조절하지 않아요. <em>VAT 포함</em>
        </Lead>

        {PLANS.map((p) => (
          <Plan key={p.key} $featured={p.featured}>
            {p.ribbon && <span className="ribbon">{p.ribbon}</span>}
            <div className="head">
              <span className="badge">{p.hours}시간</span>
              <span className="name">{p.name}</span>
            </div>
            <div className="price">{won(p.price)}</div>
            <ul>{p.desc.map((d, i) => <li key={i}>{d}</li>)}</ul>
          </Plan>
        ))}

        <Notes>
          <div><h4>표준 시간 기준 요금</h4><p>- {PRICING_NOTES.base}</p></div>
          <div><h4>취소 및 변경 수수료</h4>{PRICING_NOTES.cancel.map((c, i) => <p key={i}>- {c}</p>)}</div>
          <div><h4>서비스 이용 시간 초과 시</h4>{PRICING_NOTES.overtime.map((c, i) => <p key={i}>- {c}</p>)}</div>
        </Notes>

        <Apply onClick={() => nav('/request')}>서비스 신청하기</Apply>
      </Body>
    </>
  );
}

const Bar = styled.header`
  position: sticky; top: 0; z-index: 20;
  display: flex; align-items: center; gap: 8px;
  height: 52px; padding: 0 12px;
  background: ${({ theme }) => theme.color.base};
  border-bottom: 1px solid ${({ theme }) => theme.color.line};
  button { display: flex; align-items: center; font-size: 24px; color: ${({ theme }) => theme.color.textStrong}; }
  span { font-size: ${({ theme }) => theme.font.lg}; font-weight: 700; }
`;
const Body = styled.div` padding: 18px 16px 28px; `;
const Lead = styled.p`
  font-size: 15px; color: ${({ theme }) => theme.color.textBody}; line-height: 1.6; margin-bottom: 18px;
  b { color: ${({ theme }) => theme.color.primary}; }
  em { font-style: normal; font-size: 12px; color: ${({ theme }) => theme.color.textSub}; }
`;
const Plan = styled.div`
  position: relative; margin-bottom: 14px; border-radius: ${({ theme }) => theme.radius.lg};
  padding: 20px 18px;
  border: 1.5px solid ${({ theme }) => theme.color.primary};
  background: ${({ theme, $featured }) => ($featured ? theme.color.primary : theme.color.primaryPale)};
  color: ${({ theme, $featured }) => ($featured ? '#fff' : theme.color.textStrong)};
  ${({ $featured }) => $featured && 'box-shadow: 0 8px 20px rgba(244,121,32,0.28); margin-top: 22px;'}
  .ribbon {
    position: absolute; top: -12px; left: 18px; background: #333; color: #fff;
    font-size: 11px; font-weight: 700; padding: 5px 10px; border-radius: 999px;
  }
  .head { display: flex; align-items: center; gap: 10px; }
  .badge {
    padding: 4px 12px; border-radius: 999px; font-size: 13px; font-weight: 700;
    background: ${({ theme, $featured }) => ($featured ? '#fff' : theme.color.primary)};
    color: ${({ theme, $featured }) => ($featured ? theme.color.primary : '#fff')};
  }
  .name { font-size: 19px; font-weight: 800; }
  .price {
    margin: 10px 0 12px; font-size: 26px; font-weight: 800;
    color: ${({ theme, $featured }) => ($featured ? '#FFF06B' : theme.color.primary)};
  }
  ul { display: flex; flex-direction: column; gap: 6px; }
  li { font-size: 14px; line-height: 1.5; padding-left: 14px; position: relative; }
  li::before { content: '✓'; position: absolute; left: 0; }
`;
const Notes = styled.div`
  margin-top: 8px; background: ${({ theme }) => theme.color.bg};
  border-radius: ${({ theme }) => theme.radius.lg}; padding: 20px;
  display: flex; flex-direction: column; gap: 16px;
  h4 { font-size: 15px; font-weight: 800; margin-bottom: 8px; }
  p { font-size: 13.5px; color: ${({ theme }) => theme.color.textBody}; line-height: 1.7; }
`;
const Apply = styled.button`
  width: 100%; height: 54px; margin-top: 20px; border-radius: ${({ theme }) => theme.radius.md};
  background: linear-gradient(135deg, #F9A05A, #F47920); color: #fff;
  font-size: 16px; font-weight: 800; box-shadow: ${({ theme }) => theme.shadow.float};
`;
