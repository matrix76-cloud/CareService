import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { CERT_STEPS } from '../domain/mockData';
import { LogoMark } from './icons';

// 병원동행매니저 자격증 독립 안내 페이지 (한국직업능력진흥원 정식 등록 민간자격)
const C = {
  orange: '#F47920', orangeDark: '#E86A10', cream: '#FFF8F0', creamDeep: '#FFF1E0',
  text: '#333333', sub: '#888888', line: '#ECECEC', star: '#FFB23E',
};

const FACTS = [
  { k: '자격등록번호', v: '2024-005002' },
  { k: '주무부처', v: '보건복지부' },
  { k: '자격발급기관', v: '한국직업능력진흥원' },
  { k: '협회 연락처', v: '02-465-9447' },
];

const EXAM = [
  { q: '합격 기준', a: '100점 만점 중 60점 이상' },
  { q: '점수 산정', a: '수강점수 40% + 시험점수 60%' },
  { q: '시험 방식', a: '온라인 시험 · 기출문제 무료 제공' },
  { q: '합격률', a: '97%' },
];

export default function CertPage() {
  return (
    <Root>
      <Header>
        <Bar>
          <Link className="brand" to="/">
            <LogoMark size={40} color={C.orange} />
            <strong>구해줘 홍여사</strong>
          </Link>
          <Link className="home" to="/">← 홈으로</Link>
        </Bar>
      </Header>

      {/* 히어로 */}
      <Hero>
        <span className="ribbon">★★★ 합격률 97% ★★★</span>
        <p className="org">한국직업능력진흥원 × 보건복지부</p>
        <h1>병원동행매니저</h1>
        <p className="sub">자격증 정식 발급기관 · 한국직업능력진흥원</p>
        <div className="badges">
          <span>보건복지부 주무부처</span>
          <span>정식 등록 민간자격</span>
          <span>이력서 정식 기재 가능</span>
        </div>
      </Hero>

      <Wrap>
        {/* 과정 소개 */}
        <Block>
          <h2>병원동행매니저 1급 자격증 과정 소개</h2>
          <Define>
            <h3>병원동행매니저란?</h3>
            <p>정기적 또는 비정기적으로 통원치료를 하는 환자를 대상으로 하는 <b>오프라인 동행서비스</b> 전문 인력입니다. 환자의 병원 방문 시 필요한 지원 제공 방법을 배우고, 환자의 요구에 맞춘 맞춤형 서비스를 제공합니다.</p>
          </Define>
          <Cards3>
            <div><h4>학습목표</h4><p>환자의 병원 방문 시 필요한 지원 제공 방법을 배우고 맞춤형 서비스를 제공합니다.</p></div>
            <div><h4>학습대상</h4><p>의료분야 종사자, 취업준비생, 노인 관련 기관 종사자, 사회복지 관련 종사자 등</p></div>
            <div><h4>활동분야</h4><p>노인복지관, 실버타운, 요양보호시설, 노인전문병원, 의료관광 등</p></div>
          </Cards3>
        </Block>

        {/* 자격증 정보 */}
        <Block>
          <h2>자격증 정보</h2>
          <Facts>
            {FACTS.map((f) => (
              <div key={f.k}><span>{f.k}</span><b>{f.v}</b></div>
            ))}
          </Facts>
        </Block>

        {/* 시험 안내 */}
        <Block>
          <h2>자격증 시험 안내</h2>
          <p className="lead">기출문제 무료 제공으로 누구나 어렵지 않게 자격증을 취득할 수 있습니다.</p>
          <Exam>
            {EXAM.map((e) => (
              <div key={e.q}><span>{e.q}</span><b>{e.a}</b></div>
            ))}
          </Exam>
        </Block>

        {/* 취득 절차 */}
        <Block>
          <h2>자격증 취득 절차</h2>
          <Steps>
            {CERT_STEPS.map((s) => (
              <div className="step" key={s.n}>
                <span className="n">{s.n}</span>
                <strong>{s.t}</strong>
                <p>{s.d}</p>
              </div>
            ))}
          </Steps>
        </Block>

        {/* 이력서 기재 강조 */}
        <Highlight>
          <p className="small">한국직업능력진흥원 정식 등록 자격증</p>
          <h2>이력서에 <b>정식으로 기재</b> 가능합니다!</h2>
          <p className="desc">취득일 · 등급(1급) · 발행처(한국직업능력진흥원)를 이력서 보유자격증란에 정식으로 기재할 수 있습니다.</p>
        </Highlight>

        <CtaRow>
          <a className="primary" href="https://www.pqi.kr/license/license_130" target="_blank" rel="noopener noreferrer">자격증 상세 보기</a>
          <Link className="ghost" to="/">홈으로 돌아가기</Link>
        </CtaRow>
      </Wrap>

      <Foot>© 주식회사 홍컴즈 · 병원동행매니저 자격 안내 (자격발급기관 : 한국직업능력진흥원)</Foot>
    </Root>
  );
}

/* ---------------- styled ---------------- */
const Root = styled.div` background: #fff; color: ${C.text}; min-height: 100vh; `;
const Header = styled.header` position: sticky; top: 0; z-index: 10; background: #fff; border-bottom: 1px solid ${C.line}; `;
const Bar = styled.div`
  max-width: 1100px; margin: 0 auto; height: 64px; padding: 0 24px;
  display: flex; align-items: center; justify-content: space-between;
  .brand { display: flex; align-items: center; gap: 10px; text-decoration: none; color: ${C.text}; }
  .brand strong { font-size: 19px; font-weight: 800; }
  .home { text-decoration: none; color: ${C.sub}; font-size: 15px; font-weight: 600; }
  .home:hover { color: ${C.orange}; }
`;
const Hero = styled.section`
  text-align: center; padding: 72px 24px 64px;
  background: linear-gradient(160deg, ${C.creamDeep}, #fff);
  .ribbon { display: inline-block; color: ${C.orangeDark}; font-weight: 800; font-size: 15px; letter-spacing: 1px; }
  .org { margin-top: 18px; color: ${C.sub}; font-size: 16px; font-weight: 700; }
  h1 { margin: 10px 0; font-size: 56px; font-weight: 900; color: ${C.orange}; letter-spacing: -1px; }
  .sub { color: ${C.text}; font-size: 16px; font-weight: 600; }
  .badges { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; margin-top: 26px; }
  .badges span { background: #fff; border: 1px solid #FCE0C2; color: ${C.orangeDark};
    font-size: 14px; font-weight: 700; padding: 9px 18px; border-radius: 999px; }
`;
const Wrap = styled.div` max-width: 1100px; margin: 0 auto; padding: 16px 24px 64px; `;
const Block = styled.section`
  margin-top: 56px;
  h2 { text-align: center; font-size: 28px; font-weight: 800; margin-bottom: 8px; }
  .lead { text-align: center; color: ${C.sub}; font-size: 16px; margin-bottom: 24px; }
`;
const Define = styled.div`
  margin-top: 24px; background: ${C.cream}; border: 1px solid ${C.line}; border-radius: 18px; padding: 32px 36px; text-align: center;
  h3 { font-size: 20px; font-weight: 800; color: ${C.orange}; margin-bottom: 12px; }
  p { font-size: 16px; line-height: 1.8; } b { color: ${C.orangeDark}; }
`;
const Cards3 = styled.div`
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 16px;
  div { background: #fff; border: 1px solid ${C.line}; border-radius: 14px; padding: 24px 22px; }
  h4 { font-size: 16px; font-weight: 800; color: ${C.orange}; margin-bottom: 10px; }
  p { font-size: 14px; color: ${C.text}; line-height: 1.7; }
`;
const Facts = styled.div`
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-top: 8px;
  div { background: ${C.cream}; border: 1px solid ${C.line}; border-radius: 14px; padding: 26px 16px; text-align: center; }
  span { display: block; font-size: 13px; color: ${C.sub}; margin-bottom: 10px; }
  b { font-size: 18px; font-weight: 800; }
`;
const Exam = styled.div`
  display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px;
  div { display: flex; align-items: center; justify-content: space-between;
    background: #fff; border: 1px solid ${C.line}; border-radius: 14px; padding: 22px 26px; }
  span { font-size: 16px; font-weight: 700; color: ${C.text}; }
  b { font-size: 17px; font-weight: 800; color: ${C.orange}; }
`;
const Steps = styled.div`
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-top: 8px;
  .step { border: 1px solid ${C.line}; border-radius: 16px; padding: 26px 22px; background: #fff; text-align: center; }
  .n { display: inline-block; width: 38px; height: 38px; line-height: 38px; border-radius: 50%;
    background: ${C.orange}; color: #fff; font-weight: 800; font-size: 15px; }
  strong { display: block; margin: 14px 0 8px; font-size: 18px; font-weight: 800; }
  p { font-size: 14px; color: ${C.sub}; line-height: 1.6; white-space: pre-line; }
`;
const Highlight = styled.section`
  margin-top: 56px; text-align: center; border-radius: 22px; padding: 56px 24px;
  background: linear-gradient(135deg, ${C.orange}, ${C.orangeDark}); color: #fff;
  .small { font-size: 15px; opacity: .9; font-weight: 600; }
  h2 { font-size: 36px; font-weight: 900; margin: 12px 0 14px; } b { color: #FFE3B8; }
  .desc { font-size: 16px; line-height: 1.7; opacity: .95; max-width: 640px; margin: 0 auto; }
`;
const CtaRow = styled.div`
  display: flex; gap: 14px; justify-content: center; margin-top: 44px;
  a { text-decoration: none; padding: 16px 40px; border-radius: 999px; font-size: 16px; font-weight: 700; }
  .primary { background: ${C.orange}; color: #fff; }
  .primary:hover { background: ${C.orangeDark}; }
  .ghost { background: #fff; color: ${C.text}; border: 1px solid ${C.line}; }
`;
const Foot = styled.footer` text-align: center; color: ${C.sub}; font-size: 13px; padding: 40px 24px; border-top: 1px solid ${C.line}; `;
