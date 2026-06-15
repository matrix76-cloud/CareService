import styled from 'styled-components';
import { NavLink } from 'react-router-dom';
import { IoHome, IoClipboard, IoChatbubbleEllipses, IoPerson } from 'react-icons/io5';

const TABS = [
  { to: '/', label: '홈', Icon: IoHome, end: true },
  { to: '/applications', label: '받은 지원', Icon: IoClipboard },
  { to: '/chat', label: '채팅', Icon: IoChatbubbleEllipses },
  { to: '/my', label: '마이', Icon: IoPerson },
];

export default function BottomTab() {
  return (
    <Bar>
      {TABS.map((t) => (
        <Item key={t.to} to={t.to} end={t.end}>
          <span className="ico"><t.Icon /></span>
          <span className="label">{t.label}</span>
        </Item>
      ))}
    </Bar>
  );
}

const Bar = styled.nav`
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: ${({ theme }) => theme.maxWidth};
  height: 64px;
  display: flex;
  background: ${({ theme }) => theme.color.base};
  border-top: 1px solid ${({ theme }) => theme.color.line};
  padding-bottom: env(safe-area-inset-bottom);
  z-index: 50;
`;
const Item = styled(NavLink)`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  color: ${({ theme }) => theme.color.textSub};
  font-size: 11px;
  text-decoration: none;
  .ico { font-size: 22px; opacity: 0.55; display: flex; align-items: center; }
  .ico svg { display: block; }
  &.active {
    color: ${({ theme }) => theme.color.primary};
    font-weight: 700;
    .ico { opacity: 1; }
  }
`;
