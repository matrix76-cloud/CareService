import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  * { margin: 0; padding: 0; box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
  html, body, #root { height: 100%; }
  html { scroll-behavior: smooth; }
  body {
    font-family: 'Pretendard', -apple-system, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif;
    color: ${({ theme }) => theme.color.textStrong};
    background: ${({ theme }) => theme.color.bg};
    font-size: ${({ theme }) => theme.font.base};
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
    width: 100%;
    overflow-x: hidden;   /* 가로 스크롤 방지 (모바일 1~2px 삐짐 차단) */
  }
  img { max-width: 100%; }
  button { font-family: inherit; cursor: pointer; border: none; background: none; }
  input, textarea, select { font-family: inherit; font-size: ${({ theme }) => theme.font.md}; }
  a { color: inherit; text-decoration: none; }
  ul, ol { list-style: none; }
`;
