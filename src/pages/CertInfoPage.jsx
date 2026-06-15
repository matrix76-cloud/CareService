import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { IoChevronBack } from 'react-icons/io5';
import { CERT_STEPS } from '../domain/mockData';

// 모바일 병원동행 매니저 자격증 안내 — PC 랜딩 자격증 섹션 기반
export default function CertInfoPage() {
  const nav = useNavigate();
  return (
    <>
      <Bar>
        <button onClick={() => nav(-1)} aria-label="뒤로"><IoChevronBack /></button>
        <span>병원동행 매니저 자격증</span>
      </Bar>
      <Body>
        <Lead>
          <b>병원동행매니저</b>는 통원치료 환자의 병원 방문에 동행하여 필요한 지원을 제공하는 전문 인력입니다.
          <em>(주무부처 보건복지부 · 민간자격)</em> 구해줘 홍여사는 자격증 보유자 중 <b>자체 심사</b>를 통과한 분만 활동합니다.
        </Lead>

        <InfoCards>
          <Info>
            <h4>학습목표</h4>
            <p>환자의 병원 방문 시 필요한 지원 제공 방법을 배우고, 요구에 맞춘 맞춤형 서비스를 제공합니다.</p>
          </Info>
          <Info>
            <h4>학습대상</h4>
            <p>의료분야 종사자, 취업준비생, 노인 관련 기관 종사자, 사회복지 관련 종사자 등</p>
          </Info>
          <Info>
            <h4>활동분야</h4>
            <p>노인복지관, 실버타운, 요양보호시설, 노인전문병원, 의료관광 등</p>
          </Info>
        </InfoCards>

        <StepTitle>자격증 취득 절차</StepTitle>
        <Steps>
          {CERT_STEPS.map((s) => (
            <Step key={s.n}>
              <span className="n">{s.n}</span>
              <div className="txt">
                <strong>{s.t}</strong>
                <p>{s.d}</p>
              </div>
            </Step>
          ))}
        </Steps>

        <Cta href="https://www.pqi.kr/license/license_130" target="_blank" rel="noopener noreferrer">
          PQI 자격증 상세 보기 →
        </Cta>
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
  font-size: 15px; color: ${({ theme }) => theme.color.textStrong}; line-height: 1.65; margin-bottom: 20px;
  b { color: ${({ theme }) => theme.color.primary}; }
  em { font-style: normal; color: ${({ theme }) => theme.color.textSub}; }
`;
const InfoCards = styled.div` display: flex; flex-direction: column; gap: 10px; `;
const Info = styled.div`
  background: ${({ theme }) => theme.color.primaryPale};
  border: 1px solid ${({ theme }) => theme.color.line};
  border-radius: ${({ theme }) => theme.radius.md}; padding: 16px 18px;
  h4 { font-size: 15px; font-weight: 800; color: ${({ theme }) => theme.color.primary}; margin-bottom: 6px; }
  p { font-size: 14px; color: ${({ theme }) => theme.color.textStrong}; line-height: 1.6; }
`;
const StepTitle = styled.h3` text-align: center; font-size: 19px; font-weight: 800; margin: 30px 0 14px; `;
const Steps = styled.div` display: flex; flex-direction: column; gap: 10px; `;
const Step = styled.div`
  display: flex; gap: 14px; align-items: flex-start;
  background: ${({ theme }) => theme.color.base};
  border: 1px solid ${({ theme }) => theme.color.line};
  border-radius: ${({ theme }) => theme.radius.md}; padding: 16px 18px;
  .n {
    flex-shrink: 0; width: 34px; height: 34px; line-height: 34px; text-align: center;
    border-radius: 50%; background: ${({ theme }) => theme.color.primary}; color: #fff;
    font-size: 14px; font-weight: 800;
  }
  .txt strong { display: block; font-size: 16px; font-weight: 800; margin-bottom: 4px; }
  .txt p { font-size: 13.5px; color: ${({ theme }) => theme.color.textBody}; line-height: 1.55; white-space: pre-line; }
`;
const Cta = styled.a`
  display: block; text-align: center; margin-top: 22px; padding: 15px;
  border-radius: ${({ theme }) => theme.radius.pill};
  background: #4DB6AC; color: #fff; font-size: 15px; font-weight: 700; text-decoration: none;
`;
