import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import { REQUEST_FEED, VIDEOS, CERT_STEPS, PROCESS_STEPS, NOTIFY_SAMPLES } from '../domain/mockData';
import { PLANS, PRICING_NOTES, won } from '../domain/pricing';
import { LogoMark, IconCompany, IconHomeCare, IconUser, IconMenu } from './icons';
import { PROCESS_ART, ArtPrice, ArtShield, ArtMatch } from './processArt';

// 미니멀 개편 (쉐어잇 톤) — 무채색 명도 계층 + 오렌지는 포인트로만
const C = {
  // 브랜드 포인트 (CTA·아이콘에만 절제해서 사용)
  orange: '#F47920', orangeDark: '#E86A10', green: '#4DB6AC', greenDark: '#3DA59B',
  // 무채색 텍스트 계층 (쉐어잇 gray014~gray084 차용)
  ink: '#191919',      // 거의 검정 — 제목
  text: '#3A3A3A',     // 본문
  gray: '#6B6B6B',     // 보조 본문
  sub: '#9A9A9A',      // 캡션·약한 텍스트
  line: '#ECECEC',     // 얇은 경계선
  soft: '#F7F7F8',     // 아주 옅은 회색 섹션 배경
  mint: '#F7F7F8', star: '#FFB23E',
};

// 가운데 2x2 이미지 그리드 (플레이스홀더 — 실제 사진은 img 경로 채우면 교체)
// img: public/gallery/ 에 사진을 넣으면 실사로 자동 교체 (없으면 그라데이션+이모지 fallback)
const TILES = [
  { id: 't1', copy: '구해줘 홍여사\n통합돌봄 서비스', grad: 'linear-gradient(135deg,#F9A05A,#F47920)', emoji: '🧹', img: '/gallery/care-1.jpg' },
  { id: 't2', emoji: '📖', grad: 'linear-gradient(135deg,#F6C28B,#EBA15C)', img: '/gallery/care-2.jpg' },
  { id: 't3', emoji: '🍚', grad: 'linear-gradient(135deg,#F4B27A,#E89A55)', img: '/gallery/care-3.jpg' },
  { id: 't4', copy: '병원, 이동 생활을\n하나로', grad: 'linear-gradient(135deg,#EE8A3D,#E86A10)', emoji: '🚗', img: '/gallery/care-4.jpg' },
];

// 구해줘 홍여사 차별점 — 실제 사진(위) + 제목·설명(아래) 가로 3열 카드
// img 로드 실패 시 art(일러스트)가 fallback 으로 표시됨
const ABOUT_FEATURES = [
  { img: '/gallery/care-1.jpg', art: <ArtPrice />, title: '정찰제 고정 요금', desc: '시간제 정찰가로 고정. 흥정·추가요금 걱정 없이 투명하게.' },
  { img: '/gallery/care-2.jpg', art: <ArtShield />, title: '자격증 + 심사 매니저', desc: '병원동행 자격증 보유자만, 자체 심사를 통과해야 활동합니다.' },
  { img: '/gallery/care-3.jpg', art: <ArtMatch />, title: '자유로운 매칭', desc: '매니저는 소속이 아니에요. 승인된 매니저가 모든 요청에 지원하면 한 명을 직접 고르세요.' },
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

function AboutFeature({ img, art, title, desc, i }) {
  const [ref, shown] = useInView();
  return (
    <FeatureCard ref={ref} className={shown ? 'show' : ''} style={{ '--i': i }}>
      <div className="photo">
        <span className="fallback">{art}</span>
        <img src={img} alt={title} onError={(e) => { e.currentTarget.style.display = 'none'; }} />
      </div>
      <div className="txt">
        <strong>{title}</strong>
        <p>{desc}</p>
      </div>
    </FeatureCard>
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
              <AboutFeature key={f.title} {...f} i={i} />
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
              <NotifyCard key={n.key} className="notify-card has-shot">
                <span className="tag">{n.label} <em>· {n.to}</em></span>
                <div className="kk">
                  <img src={n.img} alt={`${n.label} 알림톡 예시`} onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.closest('.notify-card')?.classList.remove('has-shot'); }} />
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
  .txt strong { font-size: 26px; font-weight: 800; color: ${C.ink}; letter-spacing: -0.5px; }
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
  .sub { font-size: 19px; font-weight: 500; color: ${C.gray}; }
  h1 { margin-top: 12px; font-size: 50px; font-weight: 800; line-height: 1.18; color: ${C.ink}; letter-spacing: -1.5px; }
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
    width: 104px; height: 104px; border-radius: 50%;
    border: 1px solid ${C.line}; color: ${C.ink}; background: ${C.soft};
    display: flex; align-items: center; justify-content: center; transition: .15s;
  }
  .lb { font-size: 16px; font-weight: 600; color: ${C.text}; }
  &:hover .ring { background: ${C.ink}; border-color: ${C.ink}; color: #fff; }
`;
const ReviewStack = styled.div`
  position: relative; margin: 8px 0 22px;
  .back { position: absolute; top: 8px; left: 8px; right: -5px; bottom: -5px;
          background: ${C.soft}; border: 1px solid ${C.line}; border-radius: 14px; }
  .card { position: relative; background: #fff; border: 1px solid ${C.line}; border-radius: 14px;
          padding: 16px 18px; }
  .tab { display: inline-block; font-size: 12px; font-weight: 700; color: ${C.gray};
         background: ${C.soft}; padding: 4px 10px; border-radius: 6px; }
  .author { margin: 10px 0 6px; font-size: 13px; color: ${C.sub}; }
  .body { font-size: 14px; color: ${C.text}; line-height: 1.6; }
`;
const ApplyBtn = styled.button`
  width: 100%; height: 56px; border-radius: 12px;
  background: ${C.orange}; color: #fff; font-size: 17px; font-weight: 700;
  display: flex; align-items: center; justify-content: center; gap: 8px;
  transition: background .15s;
  &:hover { background: ${C.orangeDark}; }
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
  background: #fff; border: 1px solid ${C.line}; border-radius: 18px; padding: 24px;
  h2 { font-size: 22px; font-weight: 800; color: ${C.ink}; letter-spacing: -0.5px; }
  .desc { margin: 6px 0 16px; color: ${C.gray}; font-weight: 500; }
  button { display: block; width: 100%; height: 52px; margin-top: 10px; border-radius: 12px;
           background: #fff; border: 1px solid ${C.line}; font-size: 15px; font-weight: 700; color: ${C.text}; transition: .15s;
           &:hover { border-color: ${C.ink}; } }
  button.primary { background: ${C.ink}; border-color: ${C.ink}; color: #fff;
                   &:hover { background: #000; border-color: #000; } }
  .note { margin-top: 12px; font-size: 13px; color: ${C.sub}; text-align: center; }
`;
const Contact = styled.a`
  display: flex; align-items: center; gap: 14px; padding: 16px; background: ${C.soft}; border-radius: 14px;
  .badge { flex-shrink: 0; text-align: center; line-height: 1.2; padding: 9px 11px; font-size: 13px; font-weight: 800;
           background: #fff; color: ${C.gray}; border: 1px solid ${C.line}; border-radius: 8px; }
  .num strong { font-size: 30px; font-weight: 800; color: ${C.ink}; letter-spacing: .3px; }
  .num .time { display: block; margin-top: 2px; font-size: 13px; color: ${C.gray}; font-weight: 500; }
`;

/* 보조 섹션 */
const Section = styled.section`
  padding: 56px 0; scroll-margin-top: 80px; &.gray { background: ${C.soft}; } &.blue { background: ${C.soft}; }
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
  a { font-size: 15.5px; font-weight: 500; color: ${C.gray}; cursor: pointer; transition: color .15s; &:hover { color: ${C.ink}; } }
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
  margin: 48px auto 0; max-width: 1100px;
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px;
  @media (max-width: 1024px) { grid-template-columns: 1fr; gap: 18px; margin-top: 28px; }
`;
const FeatureCard = styled.div`
  background: #fff; border: 1px solid ${C.line}; border-radius: 18px; overflow: hidden;

  .photo { position: relative; aspect-ratio: 4 / 3; background: ${C.soft}; }
  .photo .fallback { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; }
  .photo .fallback svg { width: 46%; height: 46%; display: block; }
  .photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }

  .txt { padding: 24px 24px 28px; }
  .txt strong { display: block; font-size: 20px; font-weight: 800; line-height: 1.35; color: ${C.ink}; letter-spacing: -0.4px; }
  .txt p { margin-top: 12px; font-size: 15px; color: ${C.gray}; line-height: 1.75; }

  /* 아래에서 떠오르는 등장 애니메이션 (scroll-in, 카드별 시차) */
  opacity: 0; transform: translateY(28px);
  transition: opacity .6s ease, transform .6s cubic-bezier(.16,.84,.34,1);
  transition-delay: calc(var(--i, 0) * .12s);
  &.show { opacity: 1; transform: translateY(0); }

  @media (max-width: 1024px) {
    .txt { padding: 18px 18px 22px; }
    .txt strong { font-size: 18px; }
    .txt p { margin-top: 10px; font-size: 14.5px; }
  }
`;
const ProcessGrid = styled.div`
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 30px; margin: 40px auto 0; max-width: 920px;
  @media (max-width: 1024px) { grid-template-columns: repeat(2, 1fr); gap: 26px; }
  @media (max-width: 560px) { grid-template-columns: 1fr; gap: 14px; margin-top: 24px; }
`;
const processHl = keyframes`
  0%, 18%, 100% { border-color: ${C.line}; box-shadow: none; transform: translateY(0); }
  9% { border-color: ${C.ink}; box-shadow: 0 12px 28px rgba(0,0,0,.10); transform: translateY(-4px); }
`;
const processNum = keyframes`
  0%, 18%, 100% { color: #F2F2F2; }
  9% { color: #DADADA; }
`;
const ProcessCard = styled.div`
  position: relative;
  border-radius: 16px; padding: 28px 26px; background: #fff; border: 1px solid ${C.line};
  animation: ${processHl} 7.2s ease-in-out infinite;
  animation-delay: calc(var(--i, 0) * 1.2s);
  .num { position: absolute; top: 20px; right: 24px; font-size: 46px; font-weight: 800; color: #F2F2F2; line-height: 1; z-index: 0; animation: ${processNum} 7.2s ease-in-out infinite; animation-delay: calc(var(--i, 0) * 1.2s); }
  .art { position: relative; z-index: 1; width: 64px; height: 64px; display: flex; align-items: center; justify-content: center; font-size: 42px; }
  .art svg { width: 100%; height: 100%; display: block; }
  .txt { position: relative; z-index: 1; margin-top: 16px; }
  strong { display: block; margin: 0 0 8px; font-size: 18px; font-weight: 800; color: ${C.ink}; letter-spacing: -0.4px; }
  p { font-size: 14px; color: ${C.gray}; line-height: 1.65; white-space: pre-line; }

  /* 단계 흐름 화살표 — 카드 사이 gap 에 표시, 줄 끝(3n)은 숨김 */
  &::after {
    content: '→'; position: absolute; top: 50%; right: -22px; transform: translateY(-50%);
    font-size: 24px; font-weight: 400; color: #CBCBCB; line-height: 1; z-index: 2; pointer-events: none;
  }
  &:nth-child(3n)::after { content: none; }

  @media (max-width: 1024px) {
    &:nth-child(3n)::after { content: '→'; }   /* 2열에선 3n 규칙 해제 */
    &:nth-child(2n)::after { content: none; }   /* 2열 줄 끝(짝수)만 숨김 */
  }
  @media (max-width: 560px) {
    padding: 22px 20px; .art { width: 56px; height: 56px; font-size: 36px; }
    &::after, &:nth-child(3n)::after { content: '↓'; right: 50%; top: auto; bottom: -12px; transform: translateX(50%); }
    &:last-child::after { content: none; }
  }
  @media (prefers-reduced-motion: reduce) { &, .num { animation: none; } }
`;
const NotifyGrid = styled.div`
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; margin-top: 44px;
  @media (max-width: 1024px) { grid-template-columns: repeat(2, 1fr); gap: 18px; margin-top: 30px; }
  @media (max-width: 560px) { grid-template-columns: 1fr; }
`;
const NotifyCard = styled.div`
  display: flex; flex-direction: column; gap: 12px;
  .tag { font-size: 17px; font-weight: 800; color: ${C.text}; padding-left: 2px; }
  .tag em { font-style: normal; font-weight: 600; font-size: 14px; color: ${C.sub}; }
  .kk { position: relative; flex: 1; display: flex; flex-direction: column; min-height: 360px;
    border-radius: 16px; overflow: hidden; background: #BECDDE; padding: 18px;
    box-shadow: 0 6px 18px rgba(0,0,0,.08); }
  /* 실제 캡처가 있는 카드: 알림톡 말풍선만 크롭한 가로형 스샷 — contain + 카톡 채팅 배경색 */
  &.has-shot .kk { aspect-ratio: 19 / 17; min-height: 0; padding: 0; }
  .kk img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; z-index: 2; background: #BECDDE; }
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
  display: grid; grid-template-columns: repeat(5, 1fr); gap: 14px; margin: 46px auto 0; max-width: 1120px; align-items: stretch;
  @media (max-width: 1024px) { grid-template-columns: repeat(2, 1fr); gap: 26px 14px; margin-top: 34px; }
  @media (max-width: 560px) { grid-template-columns: 1fr; gap: 16px; }
`;
const PlanCard = styled.div`
  position: relative; border-radius: 16px; padding: 30px 20px;
  background: #fff;
  border: 1px solid ${({ $featured }) => ($featured ? C.ink : C.line)};
  color: ${C.text};
  display: flex; flex-direction: column; align-items: center; text-align: center;
  ${({ $featured }) => $featured ? 'box-shadow: 0 10px 28px rgba(0,0,0,.09);' : ''}
`;
const Ribbon = styled.div`
  position: absolute; top: -12px; left: 50%; transform: translateX(-50%); white-space: nowrap;
  background: ${C.ink}; color: #fff; font-size: 12px; font-weight: 700; padding: 6px 13px; border-radius: 999px;
`;
const TimeBadge = styled.span`
  padding: 6px 15px; border-radius: 999px; font-size: 13px; font-weight: 700;
  background: ${({ $featured }) => ($featured ? C.ink : C.soft)};
  color: ${({ $featured }) => ($featured ? '#fff' : C.gray)};
`;
const PlanName = styled.div` margin-top: 16px; font-size: 19px; font-weight: 800; color: ${C.ink}; `;
const PlanPrice = styled.div`
  margin-top: 8px; font-size: 26px; font-weight: 800; letter-spacing: -0.5px;
  color: ${({ $featured }) => ($featured ? C.orange : C.ink)};
`;
const PlanDesc = styled.ul`
  margin: 18px 0; width: 100%; text-align: left; font-size: 13.5px; line-height: 1.8; color: ${C.gray};
`;
const PlanBtn = styled.button`
  margin-top: auto; width: 100%; height: 50px; border-radius: 10px; font-size: 15px; font-weight: 700; transition: .15s;
  background: ${({ $featured }) => ($featured ? C.ink : '#fff')};
  color: ${({ $featured }) => ($featured ? '#fff' : C.ink)};
  border: 1px solid ${({ $featured }) => ($featured ? C.ink : C.line)};
  &:hover { ${({ $featured }) => ($featured ? 'background: #000;' : `border-color: ${C.ink};`)} }
`;
const NoteBox = styled.div`
  margin-top: 36px; display: grid; grid-template-columns: repeat(3,1fr); gap: 24px;
  background: ${C.soft}; border-radius: 16px; padding: 28px;
  h4 { font-size: 16px; font-weight: 800; color: ${C.ink}; margin-bottom: 10px; }
  p { font-size: 14px; color: ${C.sub}; line-height: 1.8; }
  @media (max-width: 1024px) { grid-template-columns: 1fr; gap: 18px; padding: 20px; }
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
