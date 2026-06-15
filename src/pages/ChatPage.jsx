import styled from 'styled-components';
import { Header, Page } from '../components/ui';
import { MOCK_CHATS } from '../domain/mockData';

export default function ChatPage() {
  return (
    <>
      <Header>채팅</Header>
      <Page>
        {MOCK_CHATS.map((c) => (
          <ChatRow key={c.id}>
            <Avatar>{c.name[0]}</Avatar>
            <div className="body">
              <div className="line1">
                <strong>{c.name}</strong>
                <span className="time">{c.time}</span>
              </div>
              <div className="line2">
                <p>{c.last}</p>
                {c.unread > 0 && <Badge>{c.unread}</Badge>}
              </div>
            </div>
          </ChatRow>
        ))}
        <Empty>매칭된 매니저와 여기서 대화해요.<br/>연락처는 매칭 확정 후 공개됩니다.</Empty>
      </Page>
    </>
  );
}

const ChatRow = styled.div`
  display: flex; gap: 12px; padding: 14px 4px;
  border-bottom: 1px solid ${({ theme }) => theme.color.line};
  .body { flex: 1; min-width: 0; }
  .line1 { display: flex; justify-content: space-between; }
  .line1 strong { font-size: ${({ theme }) => theme.font.md}; }
  .line1 .time { font-size: 12px; color: ${({ theme }) => theme.color.textSub}; }
  .line2 { display: flex; justify-content: space-between; align-items: center; margin-top: 3px; }
  .line2 p { font-size: ${({ theme }) => theme.font.base}; color: ${({ theme }) => theme.color.textBody}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
`;
const Avatar = styled.div`
  width: 46px; height: 46px; border-radius: 50%;
  background: ${({ theme }) => theme.color.primaryLight};
  color: ${({ theme }) => theme.color.primaryDark};
  display: flex; align-items: center; justify-content: center; font-weight: 800;
`;
const Badge = styled.span`
  flex-shrink: 0; margin-left: 8px; min-width: 20px; height: 20px; padding: 0 6px;
  background: ${({ theme }) => theme.color.primary}; color: #fff;
  border-radius: ${({ theme }) => theme.radius.pill};
  font-size: 12px; font-weight: 700;
  display: inline-flex; align-items: center; justify-content: center;
`;
const Empty = styled.p`
  margin-top: 28px; text-align: center; line-height: 1.7;
  font-size: ${({ theme }) => theme.font.sm}; color: ${({ theme }) => theme.color.textSub};
`;
