import styled from 'styled-components';
import BottomTab from './BottomTab';

// 모바일 우선 컨테이너 + 하단 탭 (숨고형)
export default function Layout({ children, hideTab }) {
  return (
    <Frame>
      <Screen>
        <Content $hasTab={!hideTab}>{children}</Content>
        {!hideTab && <BottomTab />}
      </Screen>
    </Frame>
  );
}

const Frame = styled.div`
  display: flex;
  justify-content: center;
  min-height: 100%;
  background: ${({ theme }) => theme.color.bg};
`;
const Screen = styled.div`
  position: relative;
  width: 100%;
  max-width: ${({ theme }) => theme.maxWidth};
  background: ${({ theme }) => theme.color.base};
  min-height: 100vh;
`;
const Content = styled.div`
  padding-bottom: ${({ $hasTab }) => ($hasTab ? '76px' : '0')};
`;
