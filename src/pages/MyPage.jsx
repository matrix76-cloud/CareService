import styled from 'styled-components';
import { IoStar, IoDocumentTextOutline, IoPeopleOutline, IoCardOutline, IoStarOutline, IoSettingsOutline } from 'react-icons/io5';
import { Header, Page, Card, Stars } from '../components/ui';
import { MY_PROFILE } from '../domain/mockData';
import { FEE_RATE } from '../domain/pricing';

export default function MyPage() {
  const p = MY_PROFILE;
  const menus = [
    { Icon: IoDocumentTextOutline, label: '내 병원동행 요청 내역' },
    { Icon: IoPeopleOutline, label: '내가 지원한 동행' },
    { Icon: IoCardOutline, label: '결제 · 정산 내역' },
    { Icon: IoStarOutline, label: '받은 후기' },
    { Icon: IoSettingsOutline, label: '설정' },
  ];
  return (
    <>
      <Header>마이</Header>
      <Page>
        <Profile>
          <Avatar>{p.name[0]}</Avatar>
          <div className="info">
            <div className="nm">
              {p.name}
              {p.verified && <Verified>본인인증</Verified>}
            </div>
            <div className="meta">
              <Stars><IoStar /> {p.rating.toFixed(1)}</Stars> · 후기 {p.reviews} · {p.phone}
            </div>
          </div>
        </Profile>

        <Note>
          누구나 의뢰도, 지원도 할 수 있어요. 지원 정산 시 플랫폼 수수료 {Math.round(FEE_RATE * 100)}%가 차감됩니다.
        </Note>

        <Card style={{ padding: 0 }}>
          {menus.map((m, i) => (
            <Menu key={m.label} $last={i === menus.length - 1}>
              <span className="ico"><m.Icon /></span>
              <span className="label">{m.label}</span>
              <span className="arrow">›</span>
            </Menu>
          ))}
        </Card>
      </Page>
    </>
  );
}

const Profile = styled.div`
  display: flex; gap: 14px; align-items: center; margin-bottom: 16px;
  .info .nm { font-size: ${({ theme }) => theme.font.lg}; font-weight: 800; display: flex; align-items: center; gap: 8px; }
  .info .meta { margin-top: 4px; font-size: ${({ theme }) => theme.font.sm}; color: ${({ theme }) => theme.color.textBody}; }
`;
const Avatar = styled.div`
  width: 58px; height: 58px; border-radius: 50%;
  background: ${({ theme }) => theme.color.primaryLight};
  color: ${({ theme }) => theme.color.primaryDark};
  display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 24px;
`;
const Verified = styled.span`
  font-size: 12px; font-weight: 700; color: ${({ theme }) => theme.color.primaryDark};
  background: ${({ theme }) => theme.color.primaryLight};
  padding: 3px 8px; border-radius: ${({ theme }) => theme.radius.pill};
`;
const Note = styled.p`
  padding: 12px 14px; margin-bottom: 16px;
  background: ${({ theme }) => theme.color.primaryPale};
  border-radius: ${({ theme }) => theme.radius.md};
  font-size: 13px; color: ${({ theme }) => theme.color.textBody}; line-height: 1.5;
`;
const Menu = styled.div`
  display: flex; align-items: center; gap: 12px; padding: 16px;
  border-bottom: ${({ $last, theme }) => ($last ? 'none' : `1px solid ${theme.color.line}`)};
  .ico { display: inline-flex; align-items: center; font-size: 21px; color: ${({ theme }) => theme.color.primary}; }
  .label { flex: 1; font-size: ${({ theme }) => theme.font.base}; }
  .arrow { color: ${({ theme }) => theme.color.textSub}; font-size: 20px; }
`;
