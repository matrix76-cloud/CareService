// RN 앱(WebView) 안에서 실행 중인지 판별.
// RN WebView는 페이지 스크립트 실행 전에 window.ReactNativeWebView 를 동기 주입하므로
// 렌더 시점에 바로 신뢰할 수 있다. (일반 모바일 브라우저에는 없음)
export function isWebView() {
  return typeof window !== 'undefined' && !!window.ReactNativeWebView;
}
