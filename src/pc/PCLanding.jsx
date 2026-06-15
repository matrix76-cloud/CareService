import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import { REQUEST_FEED, VIDEOS, CERT_STEPS, PROCESS_STEPS, CHAT_DEMO, NOTIFY_SAMPLES } from '../domain/mockData';
import { PLANS, PRICING_NOTES, won } from '../domain/pricing';
import { LogoMark, IconCompany, IconHomeCare, IconUser, IconMenu } from './icons';
import { PROCESS_ART, ArtPrice, ArtShield, ArtMatch } from './processArt';

// 케어인(Care-in) 랜딩 데스크탑 복제 — 오렌지 #F47920 + 그린 #4DB6AC
const C = {
  orange: '#F47920', orangeDark: '#E86A10', green: '#4DB6AC', greenDark: '#3DA59B',
  mint: '#E9F6EC', text: '#333333', sub: '#888888', line: '#ECECEC', star: '#FFB23E',
};

// 가운데 2x2 이미지 그리드 (플레이스홀더 — 실제 사진은 img 경로 채우면 교체)
// img: public/gallery/ 에 사진을 넣으면 실사로 자동 교체 (없으면 그라데이션+이모지 fallback)
const TILES = [
  { id: 't1', copy: '구해줘 홍여사\n통합돌봄 서비스', grad: 'linear-gradient(135deg,#F9A05A,#F47920)', emoji: '🧹', img: '/gallery/care-1.jpg' },
  { id: 't2', emoji: '📖', grad: 'linear-gradient(135deg,#F6C28B,#EBA15C)', img: '/gallery/care-2.jpg' },
  { id: 't3', emoji: '🍚', grad: 'linear-gradient(135deg,#F4B27A,#E89A55)', img: '/gallery/care-3.jpg' },
  { id: 't4', copy: '병원, 이동 생활을\n하나로', grad: 'linear-gradient(135deg,#EE8A3D,#E86A10)', emoji: '🚗', img: '/gallery/care-4.jpg' },
];

// 구해줘 홍여사 차별점 — 이미지(일러스트) + 설명 1줄짜리 섹션으로 펼침
const ABOUT_FEATURES = [
  { art: <ArtPrice />, title: '정찰제 고정 요금', desc: '시간제 정찰가로 고정. 흥정·추가요금 걱정 없이 투명하게.' },
  { art: <ArtShield />, title: '자격증 + 심사 매니저', desc: '병원동행 자격증 보유자만, 자체 심사를 통과해야 활동합니다.' },
  { art: <ArtMatch />, title: '자유로운 매칭', desc: '매니저는 소속이 아니에요. 승인된 매니저가 모든 요청에 지원하면 한 명을 직접 고르세요.' },
];

// 스크롤로 화면에 들어오면 한 번만 true (오른쪽에서 날아오는 효과용)
function useInView() {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setShown(true); io.unobserve(el); } },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, shown];
}

function AboutFeature({ art, title, desc, flip }) {
  const [ref, shown] = useInView();
  return (
    <FeatureRow ref={ref} className={`${flip ? 'flip' : ''} ${shown ? 'show' : ''}`}>
      <div className="art">{art}</div>
      <div className="txt">
        <strong>{title}</strong>
        <p>{desc}</p>
      </div>
    </FeatureRow>
  );
}

export default function PCLanding() {
  const notice = () => alert('준비 중인 메뉴예요.');
  return (
    <Root>
      {/* 헤더 */}
      <Header>
        <Bar>
          <Brand onClick={notice}>
            <LogoMark size={44} color={C.orange} />
            <div className="txt">
              <strong>구해줘 홍여사</strong>
              <span>병원동행 / 가사지원</span>
            </div>
          </Brand>
          <Nav>
            <a href="#about">구해줘 홍여사 알아보기</a>
            <a href="#process">이용 절차</a>
            <a href="#notify">실시간 공유</a>
            <a href="#pricing">요금제</a>
            <a href="#manager">매니저 지원</a>
            <a href="#contact">고객센터</a>
          </Nav>
          <HeaderIcons>
            <button onClick={notice}><IconUser /></button>
            <button onClick={notice}><IconMenu /></button>
          </HeaderIcons>
        </Bar>
      </Header>

      {/* 메인 히어로 3단 */}
      <Main>
        {/* 왼쪽 24% */}
        <Left>
          <p className="sub">병원, 이동, 생활을 하나로</p>
          <h1>구해줘 홍여사<br/>통합돌봄 서비스</h1>

          <CircleRow>
            <Circle onClick={notice}>
              <span className="ring"><IconCompany /></span>
              <span className="lb">병원동행</span>
            </Circle>
            <Circle onClick={notice}>
              <span className="ring"><IconHomeCare /></span>
              <span className="lb">일상케어</span>
            </Circle>
          </CircleRow>

          <ReviewStack>
            <div className="back" />
            <div className="card">
              <span className="tab">병원동행서비스</span>
              <p className="author">mo*******</p>
              <p className="body">…신 아버지 병원 동행을 부탁드렸는데, …무 친절하게 잘 챙겨주셔서 안심이 되었…</p>
            </div>
          </ReviewStack>

          <ApplyBtn onClick={notice}><IconUser size={20} /> 서비스 신청</ApplyBtn>
          <p className="hint">작성 중입니다. / 여러분의 후기도 남겨주세요!</p>
        </Left>

        {/* 가운데 45% */}
        <Center>
          {TILES.map((t) => (
            <Tile key={t.id} style={{ background: t.grad }}>
              {t.emoji && <span className="emoji">{t.emoji}</span>}
              {t.img && <img src={t.img} alt="" onError={(e) => { e.currentTarget.style.display = 'none'; }} />}
              {t.copy && <span className="copy">{t.copy}</span>}
            </Tile>
          ))}
        </Center>

        {/* 오른쪽 24% */}
        <Right>
          <ManagerCard>
            <h2>병원동행 매칭</h2>
            <p className="desc">필요할 때 바로 신청하세요</p>
            <button className="primary" onClick={notice}>병원동행 신청하기</button>
            <button onClick={notice}>매니저로 활동 신청하기</button>
            <p className="note">🛡️ 자격증 보유 + 자체 심사 통과 매니저만 활동해요</p>
          </ManagerCard>

          <Contact href="tel:010-6214-9756">
            <span className="badge">연중<br/>무휴</span>
            <div className="num">
              <strong>010-6214-9756</strong>
              <span className="time">☀️🌙 09시 ~ 22시까지</span>
            </div>
          </Contact>
        </Right>
      </Main>

      {/* 구해줘 홍여사 알아보기 */}
      <Section className="blue" id="about">
        <Wide>
          <CenterTitle>구해줘 홍여사는 <b>이렇게</b> 다릅니다</CenterTitle>
          <AboutFeatures>
            {ABOUT_FEATURES.map((f, i) => (
              <AboutFeature key={f.title} {...f} flip={i % 2 === 1} />
            ))}
          </AboutFeatures>
        </Wide>
      </Section>

      {/* 이용 절차 */}
      <Section className="gray" id="process">
        <Wide>
          <CenterTitle>서비스 <b>이용 절차</b>는 어떻게 될까요?</CenterTitle>
          <ProcessGrid>
            {PROCESS_STEPS.map((s, i) => {
              const Art = PROCESS_ART[s.n];
              return (
                <ProcessCard key={s.n} style={{ '--i': i }}>
                  <span className="num">{s.n}</span>
                  <span className="art">{Art ? <Art /> : s.ic}</span>
                  <div className="txt">
                    <strong>{s.t}</strong>
                    <p>{s.d}</p>
                  </div>
                </ProcessCard>
              );
            })}
          </ProcessGrid>
        </Wide>
      </Section>

      {/* 보호자에게 어떻게 공유되나요 */}
      <Section id="notify">
        <Wide>
          <CenterTitle>보호자에게 <b>어떻게 공유</b>되나요?</CenterTitle>
          <CenterSub>카카오톡 또는 문자로 <b>실시간 내용 전달</b> — 보호자도 안심되는 병원동행</CenterSub>
          <NotifyGrid>
            {NOTIFY_SAMPLES.map((n) => (
              <NotifyCard key={n.key}>
                <span className="tag">{n.label} <em>· {n.to}</em></span>
                <div className="kk">
                  <img src={n.img} alt="" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                  <div className="mock">
                    <div className="kkhead"><span className="dot" />알림톡 도착</div>
                    <div className="kkbody">
                      <strong>[구해줘 홍여사]</strong>
                      <p>{n.body}</p>
                      <span className="kkbtn">{n.btn}</span>
                    </div>
                  </div>
                </div>
              </NotifyCard>
            ))}
          </NotifyGrid>
        </Wide>
      </Section>

      {/* 요금제 */}
      <Section id="pricing">
        <Wide>
          <CenterTitle>병원동행 · 통합돌봄 <b>서비스 요금</b></CenterTitle>
          <CenterSub>요금은 <b>정찰제로 고정</b>입니다 — 이용자가 조절하지 않아요.</CenterSub>
          <PlanGrid>
            {PLANS.map((p) => (
              <PlanCard key={p.key} $featured={p.featured}>
                {p.ribbon && <Ribbon>{p.ribbon}</Ribbon>}
                <TimeBadge $featured={p.featured}>{p.hours}시간</TimeBadge>
                <PlanName>{p.name}</PlanName>
                <PlanPrice $featured={p.featured}>{won(p.price)}</PlanPrice>
                <PlanDesc>{p.desc.map((d, i) => <li key={i}>✓ {d}</li>)}</PlanDesc>
                <PlanBtn $featured={p.featured} onClick={notice}>신청하기</PlanBtn>
              </PlanCard>
            ))}
          </PlanGrid>
          <NoteBox>
            <div><h4>표준 시간 기준 요금</h4><p>- {PRICING_NOTES.base}</p></div>
            <div><h4>취소 및 변경 수수료</h4>{PRICING_NOTES.cancel.map((c, i) => <p key={i}>- {c}</p>)}</div>
            <div><h4>서비스 이용 시간 초과 시</h4>{PRICING_NOTES.overtime.map((c, i) => <p key={i}>- {c}</p>)}</div>
          </NoteBox>
        </Wide>
      </Section>

      {/* 알림톡 (보호자 실시간 공유) */}
      <Section className="gray" id="notify">
        <Wide>
          <CenterTitle>보호자에게 <b>어떻게</b> 공유되나요?</CenterTitle>
          <CenterSub>카카오톡 또는 문자로 <b>실시간</b> 내용 전달 — 보호자도 <b>안심</b>되는 병원동행</CenterSub>
          <PhoneWrap>
            <PhoneMock>
              <div className="bar">💬 구해줘 홍여사 동행 알림</div>
              <div className="chats">
                {CHAT_DEMO.map((c, i) => <Bubble key={i} $me={c.me}>{c.text}</Bubble>)}
              </div>
            </PhoneMock>
          </PhoneWrap>
        </Wide>
      </Section>

      {/* ── 이하 보조 섹션 ── */}
      <Section>
        <Wide>
          <SecTitle>동행신청 정보</SecTitle>
          {REQUEST_FEED.map((r) => (
            <FeedRow key={r.id}>
              <div className="who"><Avatar />{r.name}님 신청했습니다.</div>
              <div className="cols">
                <span><em>✔️ 구분</em> {r.type}</span>
                <span><em>📍 지역</em> {r.region}</span>
                <span><em>🙂 대상</em> {r.target}</span>
                <span><em>📅 이용일</em> {r.date} ({r.hours}시간)</span>
              </div>
            </FeedRow>
          ))}
          <MoreBtn onClick={notice}>더보기 +</MoreBtn>
        </Wide>
      </Section>

      <Section className="gray">
        <Wide>
          <SecTitle>병원동행매니저 이야기</SecTitle>
          <VideoGrid>
            {VIDEOS.map((v) => (
              <VideoCard key={v.id} style={{ background: v.grad }} onClick={notice}>
                <span className="play">▶</span>
                <p>{v.title}</p>
              </VideoCard>
            ))}
          </VideoGrid>
        </Wide>
      </Section>

      {/* 자격증 취득 안내 (매니저 = 자격증 필수 + 우리 심사) */}
      <Section id="manager">
        <Wide>
          <SecTitle>병원동행 매니저 자격증 안내</SecTitle>
          <CertBadges>
            <span>한국직업능력진흥원 × 보건복지부</span>
            <span>합격률 97%</span>
            <span>이력서 정식 기재 가능</span>
          </CertBadges>
          <CertLead><b>병원동행매니저</b>는 정기·비정기적으로 통원치료 환자를 대상으로 병원 방문에 동행하여 필요한 지원을 제공하는 전문 인력입니다. <b>한국직업능력진흥원</b> 정식 등록 민간자격(주무부처 보건복지부)으로, 이력서에 정식 기재할 수 있습니다. 구해줘 홍여사는 자격증 보유자 중 <b>자체 심사</b>를 통과한 분만 활동합니다.</CertLead>
          <CertInfoGrid>
            <CertInfoCard>
              <h4>학습목표</h4>
              <p>환자의 병원 방문 시 필요한 지원 제공 방법을 배우고, 환자의 요구에 맞춘 맞춤형 서비스를 제공합니다.</p>
            </CertInfoCard>
            <CertInfoCard>
              <h4>학습대상</h4>
              <p>의료분야 종사자, 취업준비생, 노인 관련 기관 종사자, 사회복지 관련 종사자 등</p>
            </CertInfoCard>
            <CertInfoCard>
              <h4>활동분야</h4>
              <p>노인복지관, 실버타운, 요양보호시설, 노인전문병원, 의료관광 등</p>
            </CertInfoCard>
          </CertInfoGrid>
          <CertStepTitle>자격증 정보</CertStepTitle>
          <CertFacts>
            <div><span>자격등록번호</span><b>2024-005002</b></div>
            <div><span>주무부처</span><b>보건복지부</b></div>
            <div><span>자격발급기관</span><b>한국직업능력진흥원</b></div>
            <div><span>협회 연락처</span><b>02-465-9447</b></div>
          </CertFacts>
          <CertStepTitle>자격증 취득 절차</CertStepTitle>
          <CertSteps>
            {CERT_STEPS.map((s) => (
              <CertCard key={s.n}>
                <span className="n">{s.n}</span>
                <strong>{s.t}</strong>
                <p>{s.d}</p>
              </CertCard>
            ))}
          </CertSteps>
          <CertNote>합격 기준 : 수강점수 40% + 시험점수 60% = 100점 만점 중 <b>60점 이상</b> 합격 · 기출문제 무료 제공으로 누구나 어렵지 않게 취득할 수 있습니다.</CertNote>
          <CertCta as={Link} to="/manager-cert">자격증 상세 보기</CertCta>
        </Wide>
      </Section>

      <Footer id="contact">
        <Wide className="foot">
          <div className="left">
            <Brand className="footbrand"><LogoMark size={34} color={C.orange} /><strong>구해줘 홍여사</strong></Brand>
            <p>주식회사 홍컴즈 &nbsp;|&nbsp; 대표자 : 이행렬 &nbsp;|&nbsp; 사업자등록번호 : 480-86-03245</p>
            <p>통신판매업 신고번호 : 2024-다산-0881 &nbsp;|&nbsp; 전화 010-6214-9756 &nbsp;|&nbsp; 이메일 kkan2222@gmail.com</p>
            <p>본점 : 서울특별시 서초구 사임당로8길 13, 4층</p>
            <p>(주)홍컴즈는 통신판매중개자이며, 통신판매의 당사자가 아닙니다.</p>
            <p className="copy">© 주식회사 홍컴즈. All rights reserved.</p>
          </div>
          <div className="right">
            <a onClick={notice}>이용약관 이용자</a>
            <a onClick={notice}>이용약관 매니저</a>
            <a onClick={notice}>개인정보처리방침</a>
            <a onClick={notice}>사이트맵</a>
          </div>
        </Wide>
      </Footer>
    </Root>
  );
}

/* ---------------- styled ---------------- */
const Root = styled.div`
  background: #fff; color: ${C.text}; min-width: 1280px;
  @media (max-width: 1024px) { min-width: 0; }
`;

const Header = styled.header` border-bottom: 1px solid ${C.line}; background: #fff; `;
const Bar = styled.div`
  max-width: 1440px; margin: 0 auto; height: 90px; padding: 0 40px;
  display: flex; align-items: center; justify-content: space-between;
  @media (max-width: 1024px) { height: 60px; padding: 0 16px; }
`;
const Brand = styled.button`
  display: flex; align-items: center; gap: 12px;
  .txt { display: flex; flex-direction: column; line-height: 1.1; text-align: left; }
  .txt strong { font-size: 30px; font-weight: 800; color: ${C.orange}; }
  .txt span { font-size: 13px; color: ${C.sub}; margin-top: 3px; }
  &.footbrand { gap: 10px; margin-bottom: 14px; }
  &.footbrand strong { font-size: 24px; color: #fff; }
  @media (max-width: 1024px) {
    gap: 9px;
    .txt strong { font-size: 20px; }
    .txt span { font-size: 11px; }
  }
`;
const HeaderIcons = styled.div`
  display: flex; align-items: center; gap: 24px;
  button { color: ${C.text}; display: flex; }
`;

const Main = styled.main`
  max-width: 1440px; margin: 0 auto; padding: 48px 40px 64px;
  display: grid; grid-template-columns: 24% 45% 24%;
  justify-content: space-between; gap: 2%; align-items: start;
  @media (max-width: 1024px) {
    grid-template-columns: 1fr; gap: 28px; padding: 24px 16px 40px;
  }
`;

const Left = styled.div`
  .sub { font-size: 22px; font-weight: 600; color: ${C.text}; }
  h1 { margin-top: 10px; font-size: 52px; font-weight: 800; line-height: 1.15; color: ${C.orange}; letter-spacing: -1px; }
  .hint { margin-top: 14px; font-size: 13px; color: ${C.sub}; }
  @media (max-width: 1024px) {
    .sub { font-size: 17px; }
    h1 { font-size: 34px; margin-top: 8px; }
  }
`;
const CircleRow = styled.div`
  display: flex; gap: 22px; margin: 30px 0;
  @media (max-width: 1024px) { justify-content: center; gap: 40px; margin: 24px 0; }
`;
const Circle = styled.button`
  display: flex; flex-direction: column; align-items: center; gap: 12px;
  .ring {
    width: 110px; height: 110px; border-radius: 50%;
    border: 2px solid ${C.orange}; color: ${C.orange};
    display: flex; align-items: center; justify-content: center; background: #fff;
  }
  .lb { font-size: 17px; font-weight: 600; color: ${C.text}; }
  &:hover .ring { background: ${C.orange}; color: #fff; transition: .15s; }
`;
const ReviewStack = styled.div`
  position: relative; margin: 8px 0 22px;
  .back { position: absolute; top: 10px; left: 10px; right: -6px; bottom: -6px;
          background: #fff; border: 1px solid ${C.line}; border-radius: 14px; box-shadow: 0 4px 14px rgba(0,0,0,.05); }
  .card { position: relative; background: #fff; border: 1px solid ${C.line}; border-radius: 14px;
          padding: 16px 18px; box-shadow: 0 4px 14px rgba(0,0,0,.06); }
  .tab { display: inline-block; font-size: 12px; font-weight: 700; color: ${C.orange};
         background: #FFF1E6; padding: 4px 10px; border-radius: 999px; }
  .author { margin: 10px 0 6px; font-size: 13px; color: ${C.sub}; }
  .body { font-size: 14px; color: ${C.text}; line-height: 1.6; }
`;
const ApplyBtn = styled.button`
  width: 100%; height: 56px; border-radius: 12px;
  background: ${C.orange}; color: #fff; font-size: 17px; font-weight: 700;
  display: flex; align-items: center; justify-content: center; gap: 8px;
  box-shadow: 0 6px 16px rgba(244,121,32,.28);
  &:active { background: ${C.orangeDark}; }
`;

const Center = styled.div`
  display: grid; grid-template-columns: 1fr 1fr; gap: 5px;
  border-radius: 18px; overflow: hidden;
`;
const Tile = styled.div`
  position: relative; aspect-ratio: 1 / 0.92; overflow: hidden;
  display: flex; align-items: center; justify-content: center;
  img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  .emoji { font-size: 76px; opacity: .9; }
  .copy { position: absolute; top: 22px; left: 22px; z-index: 1; color: #fff;
          font-size: 24px; font-weight: 800; line-height: 1.35; white-space: pre-line; text-shadow: 0 1px 8px rgba(0,0,0,.25); }
  @media (max-width: 1024px) {
    .emoji { font-size: 52px; }
    .copy { top: 14px; left: 14px; font-size: 17px; }
  }
`;

const Right = styled.aside` display: flex; flex-direction: column; gap: 20px; `;
const ManagerCard = styled.div`
  background: ${C.mint}; border-radius: 18px; padding: 24px;
  h2 { font-size: 24px; font-weight: 700; color: ${C.text}; }
  .desc { margin: 6px 0 16px; color: ${C.sub}; font-weight: 600; }
  button { display: block; width: 100%; height: 52px; margin-top: 10px; border-radius: 12px;
           background: #fff; border: 1px solid ${C.line}; font-size: 15px; font-weight: 700; color: ${C.text}; }
  button.primary { background: ${C.orange}; border-color: ${C.orange}; color: #fff;
                   &:active { background: ${C.orangeDark}; } }
  .note { margin-top: 12px; font-size: 13px; color: ${C.sub}; text-align: center; }
`;
const Contact = styled.a`
  display: flex; align-items: center; gap: 14px; padding: 4px 2px;
  .badge { flex-shrink: 0; text-align: center; line-height: 1.2; padding: 9px 11px; font-size: 13px; font-weight: 800;
           background: #FFF1E6; color: ${C.orange}; border-radius: 10px; }
  .num strong { font-size: 32px; font-weight: 700; color: ${C.orange}; letter-spacing: .5px; }
  .num .time { display: block; margin-top: 2px; font-size: 14px; color: ${C.text}; font-weight: 700; }
`;

/* 보조 섹션 */
const Section = styled.section`
  padding: 56px 0; scroll-margin-top: 80px; &.gray { background: #FAFAFA; } &.blue { background: #EEF4FB; }
  @media (max-width: 1024px) { padding: 40px 0; }
`;
const Wide = styled.div`
  max-width: 1440px; margin: 0 auto; padding: 0 40px;
  &.foot { display: flex; justify-content: space-between; gap: 40px; }
  @media (max-width: 1024px) {
    padding: 0 16px;
    &.foot { flex-direction: column; gap: 24px; }
  }
`;
const SecTitle = styled.h2`
  font-size: 28px; font-weight: 800; margin-bottom: 24px;
  @media (max-width: 1024px) { font-size: 21px; margin-bottom: 18px; }
`;

const Nav = styled.nav`
  flex: 1; display: flex; gap: 30px; justify-content: center;
  a { font-size: 16px; font-weight: 600; color: ${C.text}; cursor: pointer; &:hover { color: ${C.orange}; } }
  @media (max-width: 1024px) { display: none; }
`;
const CenterTitle = styled.h2`
  text-align: center; font-size: 34px; font-weight: 800; line-height: 1.3;
  b { color: ${C.orange}; }
  @media (max-width: 1024px) { font-size: 23px; }
`;
const CenterSub = styled.p`
  text-align: center; font-size: 17px; color: ${C.sub}; margin-top: 12px; line-height: 1.6;
  b { color: ${C.orange}; }
  .vat { display: block; font-size: 13px; margin-top: 6px; }
  @media (max-width: 1024px) { font-size: 15px; margin-top: 10px; }
`;
const AboutFeatures = styled.div`
  margin: 56px auto 0; max-width: 1000px; display: flex; flex-direction: column; gap: 28px;
  @media (max-width: 1024px) { margin-top: 28px; gap: 16px; }
`;
const FeatureRow = styled.div`
  display: flex; align-items: center; gap: 64px;
  &.flip { flex-direction: row-reverse; }

  .art {
    flex-shrink: 0; width: 340px; height: 300px; border-radius: 24px;
    background: #fff; border: 1px solid #DCE7F3;
    box-shadow: 0 8px 24px rgba(31,80,140,.08);
    display: flex; align-items: center; justify-content: center;
  }
  .art svg { width: 62%; height: 62%; display: block; }

  .txt { flex: 1; }
  .txt strong { display: block; font-size: 32px; font-weight: 800; line-height: 1.3; }
  .txt p { margin-top: 18px; font-size: 19px; color: ${C.sub}; line-height: 1.8; max-width: 560px; }

  /* 오른쪽에서 날아오는 등장 애니메이션 (scroll-in) */
  opacity: 0; transform: translateX(120px);
  transition: opacity .8s ease, transform .8s cubic-bezier(.16,.84,.34,1);
  &.show { opacity: 1; transform: translateX(0); }

  @media (max-width: 1024px) {
    flex-direction: column; gap: 16px; text-align: center;
    background: #fff; border: 1px solid #DCE7F3; border-radius: 18px;
    padding: 24px 18px; box-shadow: 0 6px 18px rgba(31,80,140,.07);
    &.flip { flex-direction: column; }
    .art { width: 150px; height: 150px; border: none; box-shadow: none; border-radius: 16px; }
    .txt strong { font-size: 21px; }
    .txt p { margin-top: 10px; font-size: 15px; line-height: 1.6; max-width: none; }
  }
`;
const ProcessGrid = styled.div`
  display: flex; flex-direction: column; gap: 16px; margin: 36px auto 0; max-width: 760px;
  @media (max-width: 560px) { gap: 12px; margin-top: 24px; }
`;
const processHl = keyframes`
  0%, 18%, 100% { border-color: ${C.line}; box-shadow: none; transform: scale(1); }
  9% { border-color: ${C.orange}; box-shadow: 0 10px 26px rgba(244,121,32,.18); transform: scale(1.018); }
`;
const processNum = keyframes`
  0%, 18%, 100% { color: #F4F4F4; }
  9% { color: #FCE3B8; }
`;
const ProcessCard = styled.div`
  position: relative; overflow: hidden;
  display: flex; align-items: center; gap: 24px;
  border-radius: 16px; padding: 22px 30px; background: #fff; border: 1px solid ${C.line};
  animation: ${processHl} 7.2s ease-in-out infinite;
  animation-delay: calc(var(--i, 0) * 1.2s);
  .num { position: absolute; top: 50%; right: 28px; transform: translateY(-50%); font-size: 64px; font-weight: 800; color: #F4F4F4; line-height: 1; z-index: 0; animation: ${processNum} 7.2s ease-in-out infinite; animation-delay: calc(var(--i, 0) * 1.2s); }
  .art { position: relative; z-index: 1; width: 96px; height: 96px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; font-size: 56px; }
  .art svg { width: 100%; height: 100%; display: block; }
  .txt { position: relative; z-index: 1; }
  strong { display: block; margin: 0 0 8px; font-size: 19px; font-weight: 800; }
  p { font-size: 14px; color: ${C.sub}; line-height: 1.6; white-space: pre-line; }
  @media (max-width: 560px) { padding: 18px 20px; gap: 16px; .art { width: 72px; height: 72px; } }
  @media (prefers-reduced-motion: reduce) { &, .num { animation: none; } }
`;
const NotifyGrid = styled.div`
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 22px; margin-top: 44px;
  @media (max-width: 1024px) { grid-template-columns: repeat(2, 1fr); gap: 18px; margin-top: 30px; }
  @media (max-width: 560px) { grid-template-columns: 1fr; }
`;
const NotifyCard = styled.div`
  display: flex; flex-direction: column; gap: 12px;
  .tag { font-size: 17px; font-weight: 800; color: ${C.text}; padding-left: 2px; }
  .tag em { font-style: normal; font-weight: 600; font-size: 14px; color: ${C.sub}; }
  .kk { position: relative; flex: 1; display: flex; flex-direction: column; min-height: 360px;
    border-radius: 16px; overflow: hidden; background: #93ACC8; padding: 18px;
    box-shadow: 0 6px 18px rgba(0,0,0,.08); }
  .kk img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 2; background: #fff; }
  .mock { flex: 1; display: flex; flex-direction: column; background: #fff; border-radius: 12px; overflow: hidden; }
  .kkhead { display: flex; align-items: center; gap: 8px; background: #FEE500; color: #3C1E1E;
    font-size: 13px; font-weight: 700; padding: 11px 15px; }
  .kkhead .dot { width: 16px; height: 16px; border-radius: 4px; background: #3C1E1E; }
  .kkbody { flex: 1; display: flex; flex-direction: column; padding: 18px 16px 18px; }
  .kkbody strong { display: block; font-size: 14px; font-weight: 800; margin-bottom: 11px; color: ${C.text}; }
  .kkbody p { font-size: 13.5px; color: #555; line-height: 1.75; white-space: pre-line; }
  .kkbtn { display: block; text-align: center; margin-top: auto; padding: 11px;
    border: 1px solid #E6E6E6; border-radius: 8px; font-size: 13px; font-weight: 600; color: #777; }
`;
const PlanGrid = styled.div`
  display: flex; flex-wrap: wrap; justify-content: center; gap: 20px; margin-top: 48px; align-items: stretch;
  & > * { width: calc((100% - 40px) / 3); }
  @media (max-width: 1024px) { gap: 30px 16px; margin-top: 34px; & > * { width: calc((100% - 16px) / 2); } }
  @media (max-width: 560px) { gap: 30px; & > * { width: 100%; } }
`;
const PlanCard = styled.div`
  position: relative; border-radius: 20px; padding: 38px 26px;
  background: ${({ $featured }) => ($featured ? C.orange : '#FFF8F0')};
  border: 1.5px solid ${C.orange};
  color: ${({ $featured }) => ($featured ? '#fff' : C.text)};
  display: flex; flex-direction: column; align-items: center; text-align: center;
  ${({ $featured }) => $featured ? 'box-shadow: 0 14px 30px rgba(244,121,32,.32); transform: translateY(-8px);' : ''}
`;
const Ribbon = styled.div`
  position: absolute; top: -15px; left: 50%; transform: translateX(-50%); white-space: nowrap;
  background: #333; color: #fff; font-size: 13px; font-weight: 700; padding: 7px 14px; border-radius: 999px;
`;
const TimeBadge = styled.span`
  padding: 8px 20px; border-radius: 999px; font-size: 15px; font-weight: 700;
  background: ${({ $featured }) => ($featured ? '#fff' : C.orange)};
  color: ${({ $featured }) => ($featured ? C.orange : '#fff')};
`;
const PlanName = styled.div` margin-top: 18px; font-size: 23px; font-weight: 800; `;
const PlanPrice = styled.div`
  margin-top: 10px; font-size: 34px; font-weight: 800;
  color: ${({ $featured }) => ($featured ? '#FFF06B' : C.orange)};
`;
const PlanDesc = styled.ul`
  margin: 22px 0; width: 100%; text-align: left; font-size: 15px; line-height: 1.95;
`;
const PlanBtn = styled.button`
  margin-top: auto; width: 100%; height: 56px; border-radius: 12px; font-size: 16.5px; font-weight: 700;
  background: ${({ $featured }) => ($featured ? '#fff' : C.orange)};
  color: ${({ $featured }) => ($featured ? C.orange : '#fff')};
`;
const NoteBox = styled.div`
  margin-top: 36px; display: grid; grid-template-columns: repeat(3,1fr); gap: 24px;
  background: #FAFAFA; border-radius: 16px; padding: 28px;
  h4 { font-size: 16px; font-weight: 800; margin-bottom: 10px; }
  p { font-size: 14px; color: ${C.sub}; line-height: 1.8; }
  @media (max-width: 1024px) { grid-template-columns: 1fr; gap: 18px; padding: 20px; }
`;
const PhoneWrap = styled.div` display: flex; justify-content: center; margin-top: 40px; `;
const PhoneMock = styled.div`
  width: 360px; max-width: 100%; background: #fff; border: 10px solid #1f1f1f; border-radius: 40px; overflow: hidden;
  box-shadow: 0 16px 40px rgba(0,0,0,.15);
  .bar { background: ${C.orange}; color: #fff; font-weight: 700; font-size: 15px; padding: 16px; text-align: center; }
  .chats { background: #B2C7DA; padding: 18px 14px; display: flex; flex-direction: column; gap: 10px; min-height: 480px; }
`;
const Bubble = styled.div`
  max-width: 78%; padding: 10px 14px; border-radius: 14px; font-size: 14px; line-height: 1.5;
  align-self: ${({ $me }) => ($me ? 'flex-start' : 'flex-end')};
  background: ${({ $me }) => ($me ? '#fff' : '#FEE500')};
  color: #222;
`;
const FeedRow = styled.div`
  display: flex; align-items: center; gap: 24px; background: #fff;
  border: 1px solid ${C.line}; border-radius: 12px; padding: 18px 24px; margin-bottom: 12px;
  .who { display: flex; align-items: center; gap: 12px; width: 240px; flex-shrink: 0; font-size: 16px; font-weight: 700; }
  .cols { flex: 1; display: flex; gap: 36px; flex-wrap: wrap; font-size: 15px; font-weight: 600; }
  .cols em { font-style: normal; color: ${C.sub}; margin-right: 6px; }
  @media (max-width: 1024px) {
    flex-direction: column; align-items: flex-start; gap: 12px; padding: 16px;
    .who { width: 100%; font-size: 15px; }
    .cols { gap: 8px 20px; font-size: 14px; }
  }
`;
const Avatar = styled.div`
  width: 44px; height: 44px; border-radius: 50%; flex-shrink: 0; background: #DCE7EF;
  background-image: radial-gradient(circle at 50% 38%, #B8CAD8 30%, transparent 31%), radial-gradient(ellipse at 50% 100%, #B8CAD8 45%, transparent 46%);
`;
const MoreBtn = styled.button`
  display: block; margin: 18px auto 0; padding: 12px 34px; border: 1px solid ${C.line}; border-radius: 999px;
  background: #fff; font-size: 15px; font-weight: 700; color: ${C.sub};
  &:hover { border-color: ${C.orange}; color: ${C.orange}; }
`;
const VideoGrid = styled.div`
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;
  @media (max-width: 1024px) { grid-template-columns: 1fr; gap: 14px; }
`;
const VideoCard = styled.div`
  position: relative; aspect-ratio: 16 / 10; border-radius: 16px; padding: 24px; color: #fff; cursor: pointer;
  .play { position: absolute; right: 20px; bottom: 18px; width: 42px; height: 42px; border-radius: 50%;
          background: rgba(255,255,255,.9); color: #333; display: flex; align-items: center; justify-content: center; font-size: 15px; }
  p { font-size: 19px; font-weight: 800; line-height: 1.4; white-space: pre-line; }
  &:hover { transform: translateY(-3px); transition: .15s; }
`;
const CertBadges = styled.div`
  display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 20px;
  span { background: #FFF1E0; color: ${C.orangeDark}; font-size: 14px; font-weight: 700;
         padding: 8px 16px; border-radius: 999px; border: 1px solid #FCE0C2; }
`;
const CertLead = styled.p`
  font-size: 17px; color: ${C.text}; line-height: 1.6; margin: 0 0 26px;
  b { color: ${C.orange}; }
`;
const CertFacts = styled.div`
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-top: 20px;
  @media (max-width: 1024px) { grid-template-columns: 1fr 1fr; }
  div { background: #fff; border: 1px solid ${C.line}; border-radius: 14px; padding: 22px 16px; text-align: center; }
  span { display: block; font-size: 13px; color: ${C.sub}; margin-bottom: 8px; }
  b { font-size: 17px; font-weight: 800; color: ${C.text}; }
`;
const CertNote = styled.p`
  margin-top: 22px; text-align: center; font-size: 15px; color: ${C.text}; line-height: 1.6;
  background: #FFF8F0; border: 1px solid ${C.line}; border-radius: 12px; padding: 16px 20px;
  b { color: ${C.orange}; }
`;
const CertInfoGrid = styled.div`
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 28px;
  @media (max-width: 1024px) { grid-template-columns: 1fr; }
`;
const CertInfoCard = styled.div`
  background: #FFF8F0; border: 1px solid ${C.line}; border-radius: 14px; padding: 24px 22px; text-align: left;
  h4 { font-size: 16px; font-weight: 800; color: ${C.orange}; margin-bottom: 10px; }
  p { font-size: 14px; color: ${C.text}; line-height: 1.7; }
`;
const CertStepTitle = styled.h3` text-align: center; font-size: 22px; font-weight: 800; margin-top: 48px; margin-bottom: 8px; `;
const CertSteps = styled.div`
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-top: 20px;
  @media (max-width: 1024px) { grid-template-columns: 1fr 1fr; }
  @media (max-width: 560px) { grid-template-columns: 1fr; }
`;
const CertCard = styled.div`
  border: 1px solid ${C.line}; border-radius: 16px; padding: 24px; background: #fff;
  .n { display: inline-block; font-size: 14px; font-weight: 800; color: #fff; background: ${C.orange};
       width: 34px; height: 34px; line-height: 34px; text-align: center; border-radius: 50%; }
  strong { display: block; margin: 14px 0 8px; font-size: 18px; font-weight: 800; }
  p { font-size: 14px; color: ${C.sub}; line-height: 1.6; white-space: pre-line; }
`;
const CertCta = styled.button`
  display: block; width: fit-content; margin: 26px auto 0; padding: 15px 40px; border-radius: 999px;
  background: ${C.green}; color: #fff; font-size: 16px; font-weight: 700;
  border: none; cursor: pointer; text-decoration: none; text-align: center;
  &:hover { background: ${C.greenDark}; }
  &:active { background: ${C.greenDark}; }
`;
const Footer = styled.footer`
  background: #2B2B2B; color: #cfcfcf; padding: 36px 0;
  .left p { font-size: 13px; line-height: 1.9; color: #b5b5b5; }
  .left .copy { margin-top: 10px; color: #888; }
  .right { display: flex; flex-direction: column; gap: 12px; align-items: flex-end; }
  .right a { font-size: 14px; color: #d5d5d5; cursor: pointer; &:hover { color: #fff; } }
  @media (max-width: 1024px) {
    padding: 28px 0;
    .right { flex-direction: row; flex-wrap: wrap; gap: 12px 18px; align-items: flex-start; }
  }
`;
