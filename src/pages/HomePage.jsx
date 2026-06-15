import { useRef, useEffect, useState } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { IoMenu } from 'react-icons/io5';
import { REQUEST_FEED, GALLERY } from '../domain/mockData';
import { ArtPrice, ArtShield, ArtMatch } from '../pc/processArt';
import { IconCompany, IconHomeCare } from '../pc/icons';

// 구해줘 홍여사 차별점 — 이미지(일러스트) + 설명
const ABOUT_FEATURES = [
  { art: <ArtPrice />, title: '정찰제 고정 요금', desc: '시간제 정찰가로 고정. 흥정·추가요금 걱정 없이 투명하게.' },
  { art: <ArtShield />, title: '자격증 + 심사 매니저', desc: '병원동행 자격증 보유자만, 자체 심사를 통과해야 활동합니다.' },
  { art: <ArtMatch />, title: '자유로운 매칭', desc: '승인된 매니저가 요청에 지원하면 한 명을 직접 고르세요.' },
];

// 스크롤로 들어오면 한 번만 true (오른쪽에서 날아오는 효과)
function useInView() {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setShown(true); io.unobserve(el); } },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, shown];
}

function MobileFeature({ art, title, desc }) {
  const [ref, shown] = useInView();
  return (
    <FeatureCard ref={ref} className={shown ? 'show' : ''}>
      <div className="art">{art}</div>
      <div className="txt">
        <strong>{title}</strong>
        <p>{desc}</p>
      </div>
    </FeatureCard>
  );
}

export default function HomePage() {
  const nav = useNavigate();
  const notice = () => alert('준비 중인 메뉴예요.');

  return (
    <Wrap>
      {/* 상단바 */}
      <TopBar>
        <Logo><b>구해줘</b> 홍여사</Logo>
        <Icons><button onClick={notice} aria-label="메뉴"><IoMenu /></button></Icons>
      </TopBar>

      {/* 히어로 */}
      <Hero>
        <p className="sub">병원, 이동, 생활을 하나로</p>
        <h1>병원동행<br/>매칭 서비스</h1>

        <Circles>
          <Circle onClick={() => nav('/request')}>
            <span className="ic"><IconCompany size={40} /></span>
            <span className="lb">병원동행</span>
          </Circle>
          <Circle onClick={notice}>
            <span className="ic"><IconHomeCare size={40} /></span>
            <span className="lb">일상케어</span>
          </Circle>
        </Circles>

        <MenuBar onClick={() => nav('/request')}>병원동행 서비스 <em>›</em></MenuBar>
        <Apply onClick={() => nav('/request')}>서비스 신청</Apply>
      </Hero>

      {/* 감성 갤러리 모자이크 */}
      <Gallery>
        {GALLERY.map((g) => (
          <Tile key={g.id} style={{ background: g.grad }} onClick={() => g.to && nav(g.to)}>
            {g.img && <img src={g.img} alt="" onError={(e) => { e.currentTarget.style.display = 'none'; }} />}
            {g.copy && <span className="copy">{g.copy}</span>}
          </Tile>
        ))}
      </Gallery>

      {/* 이렇게 다릅니다 — 이미지 + 설명 (스크롤 시 오른쪽에서 등장) */}
      <AboutSection>
        <AboutTitle>구해줘 홍여사는 <b>이렇게</b> 다릅니다</AboutTitle>
        {ABOUT_FEATURES.map((f) => (
          <MobileFeature key={f.title} {...f} />
        ))}
      </AboutSection>

      {/* 매니저 모집 박스 */}
      <ManagerBox>
        <h2>병원동행 매니저</h2>
        <p>누구나 할 수 있어요!</p>
        <button onClick={notice}>알아보기</button>
        <button onClick={notice}>매니저 활동 안내</button>
      </ManagerBox>

      {/* 전화 안내 */}
      <Phone href="tel:010-6214-9756">
        <span className="badge">연중<br/>무휴</span>
        <div className="num">
          <strong>010-6214-9756</strong>
          <span className="time">09시 ~ 22시까지</span>
        </div>
      </Phone>

      {/* 동행신청 정보 — 실시간 신청 피드 */}
      <Section>
        <SecTitle>동행신청 정보</SecTitle>
        {REQUEST_FEED.map((r) => (
          <ReqCard key={r.id}>
            <div className="head">
              <Avatar />
              <strong>{r.name}님 신청했습니다.</strong>
            </div>
            <Divider />
            <InfoRow><span className="lb">구분</span><span className="v">{r.type}</span></InfoRow>
            <InfoRow><span className="lb">지역</span><span className="v">{r.region}</span></InfoRow>
            <InfoRow><span className="lb">대상</span><span className="v">{r.target}</span></InfoRow>
            <InfoRow><span className="lb">이용일</span><span className="v">{r.date} ({r.hours}시간)</span></InfoRow>
          </ReqCard>
        ))}
      </Section>

    </Wrap>
  );
}

const Wrap = styled.div` background: ${({ theme }) => theme.color.bg}; `;
const TopBar = styled.div`
  display: flex; align-items: center; justify-content: space-between;
  height: 54px; padding: 0 18px; background: #fff;
`;
const Logo = styled.div`
  font-size: 20px; font-weight: 800; color: ${({ theme }) => theme.color.textStrong};
  b { color: ${({ theme }) => theme.color.primary}; }
`;
const Icons = styled.div`
  display: flex; gap: 16px;
  button { display: flex; align-items: center; font-size: 24px; color: ${({ theme }) => theme.color.textStrong}; }
`;

const Hero = styled.section`
  background: #fff; padding: 8px 20px 26px;
  .sub { color: ${({ theme }) => theme.color.textSub}; font-size: 15px; font-weight: 600; }
  h1 { margin-top: 6px; font-size: 30px; font-weight: 800; line-height: 1.25; color: ${({ theme }) => theme.color.primary}; }
`;
const Circles = styled.div` display: flex; gap: 28px; justify-content: center; margin: 26px 0 22px; `;
const Circle = styled.button`
  display: flex; flex-direction: column; align-items: center; gap: 10px;
  .ic {
    width: 76px; height: 76px; border-radius: 50%;
    border: 2px solid ${({ theme }) => theme.color.primary}; background: #fff;
    color: ${({ theme }) => theme.color.primary};
    display: flex; align-items: center; justify-content: center;
    box-shadow: ${({ theme }) => theme.shadow.card};
  }
  .lb { font-size: 15px; font-weight: 700; color: ${({ theme }) => theme.color.textStrong}; }
`;
const MenuBar = styled.button`
  width: 100%; text-align: left; display: flex; justify-content: space-between; align-items: center;
  background: ${({ theme }) => theme.color.bg}; border-radius: ${({ theme }) => theme.radius.md};
  padding: 16px 18px; font-size: 16px; font-weight: 700; color: ${({ theme }) => theme.color.textStrong};
  margin-bottom: 10px;
  em { font-style: normal; color: ${({ theme }) => theme.color.textSub}; font-size: 20px; }
`;
const Apply = styled.button`
  width: 100%; height: 56px; border-radius: ${({ theme }) => theme.radius.md};
  background: linear-gradient(135deg, #F9A05A, #F47920); color: #fff;
  font-size: 17px; font-weight: 800; box-shadow: ${({ theme }) => theme.shadow.float};
  &:active { transform: scale(0.99); }
`;

const Gallery = styled.section`
  display: grid; grid-template-columns: 1fr 1fr; gap: 4px;
  margin-top: 4px;
`;
const Tile = styled.div`
  position: relative; aspect-ratio: 1 / 1; overflow: hidden; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  &::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.06) 35%, rgba(0,0,0,0.42)); }
  .copy {
    position: relative; z-index: 1; color: #fff; font-size: 18px; font-weight: 800;
    line-height: 1.35; white-space: pre-line; text-align: center; padding: 0 12px;
    text-shadow: 0 1px 8px rgba(0,0,0,0.4);
  }
  &:active { opacity: 0.92; }
`;

const AboutSection = styled.section`
  margin-top: 4px; padding: 28px 16px 22px; background: #EEF4FB;
`;
const AboutTitle = styled.h2`
  text-align: center; font-size: 21px; font-weight: 800; line-height: 1.35; margin-bottom: 20px;
  b { color: ${({ theme }) => theme.color.primary}; }
`;
const FeatureCard = styled.div`
  display: flex; align-items: center; gap: 14px;
  background: #fff; border: 1px solid #DCE7F3; border-radius: 16px;
  padding: 14px 16px; margin-bottom: 12px;
  box-shadow: 0 6px 18px rgba(31,80,140,0.07);
  .art { flex-shrink: 0; width: 80px; height: 80px; display: flex; align-items: center; justify-content: center; }
  .art svg { width: 100%; height: 100%; display: block; }
  .txt strong { display: block; font-size: 16px; font-weight: 800; margin-bottom: 5px; }
  .txt p { font-size: 13.5px; color: ${({ theme }) => theme.color.textBody}; line-height: 1.55; }

  /* 오른쪽에서 날아오는 등장 */
  opacity: 0; transform: translateX(60px);
  transition: opacity 0.7s ease, transform 0.7s cubic-bezier(0.16, 0.84, 0.34, 1);
  &.show { opacity: 1; transform: translateX(0); }
`;
const ManagerBox = styled.section`
  margin: 14px 16px; padding: 24px 22px;
  background: ${({ theme }) => theme.color.primaryPale};
  border-radius: ${({ theme }) => theme.radius.lg};
  h2 { font-size: 24px; font-weight: 800; color: ${({ theme }) => theme.color.textStrong}; }
  p { margin-top: 4px; color: ${({ theme }) => theme.color.textBody}; font-weight: 600; }
  button {
    display: block; width: 100%; height: 54px; margin-top: 12px;
    background: #fff; border-radius: ${({ theme }) => theme.radius.md};
    font-size: 16px; font-weight: 700; color: ${({ theme }) => theme.color.textStrong};
    box-shadow: ${({ theme }) => theme.shadow.card};
  }
`;

const Phone = styled.a`
  display: flex; align-items: center; gap: 16px;
  margin: 18px 18px 6px; padding: 4px;
  .badge {
    flex-shrink: 0; text-align: center; line-height: 1.2; padding: 10px 12px;
    background: ${({ theme }) => theme.color.primaryLight}; color: ${({ theme }) => theme.color.primaryDark};
    border-radius: ${({ theme }) => theme.radius.md}; font-size: 14px; font-weight: 800;
  }
  .num strong { font-size: 30px; font-weight: 800; color: ${({ theme }) => theme.color.primary}; letter-spacing: 0.5px; }
  .num .time { display: block; margin-top: 2px; font-size: 15px; color: ${({ theme }) => theme.color.textBody}; font-weight: 600; }
`;

const Section = styled.section` padding: 20px 16px 0; `;
const SecTitle = styled.h2`
  font-size: 22px; font-weight: 800; margin-bottom: 14px;
  display: flex; align-items: center; justify-content: space-between;
`;
const ReqCard = styled.div`
  background: #fff; border: 1px solid ${({ theme }) => theme.color.line};
  border-radius: ${({ theme }) => theme.radius.lg}; padding: 20px;
  margin-bottom: 14px;
  .head { display: flex; align-items: center; gap: 12px; }
  .head strong { font-size: 17px; font-weight: 700; }
`;
const Avatar = styled.div`
  width: 46px; height: 46px; border-radius: 50%;
  background: #DCE7EF;
  background-image: radial-gradient(circle at 50% 38%, #B8CAD8 30%, transparent 31%), radial-gradient(ellipse at 50% 100%, #B8CAD8 45%, transparent 46%);
`;
const Divider = styled.div` height: 1px; background: ${({ theme }) => theme.color.line}; margin: 16px 0; `;
const InfoRow = styled.div`
  display: flex; align-items: center; padding: 7px 0; font-size: 17px;
  .lb { width: 110px; flex-shrink: 0; color: ${({ theme }) => theme.color.textBody}; font-weight: 600; }
  .v { font-weight: 700; color: ${({ theme }) => theme.color.textStrong}; }
`;

