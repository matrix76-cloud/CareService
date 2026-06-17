import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import RequestPage from './pages/RequestPage';
import ApplicationsPage from './pages/ApplicationsPage';
import ChatPage from './pages/ChatPage';
import MyPage from './pages/MyPage';
import PricingPage from './pages/PricingPage';
import CertInfoPage from './pages/CertInfoPage';
import PCLanding from './pc/PCLanding';
import CertPage from './pc/CertPage';
import { useIsDesktop } from './hooks/useIsDesktop';
import { isWebView } from './hooks/useIsWebView';

export default function App() {
  const isDesktop = useIsDesktop();

  // PC 화면 = 케어인st 랜딩
  if (isDesktop) {
    return (
      <Routes>
        <Route path="/manager-cert" element={<CertPage />} />
        <Route path="*" element={<PCLanding />} />
      </Routes>
    );
  }

  // 모바일 웹(웹뷰 아닌 일반 브라우저) = PC 랜딩 홍보 내용 그대로
  // (앱 하단 탭바는 PCLanding에 없으므로 자동 제거됨, 사업자 정보 푸터는 유지)
  if (!isWebView()) {
    return (
      <Routes>
        <Route path="/manager-cert" element={<CertPage />} />
        <Route path="*" element={<PCLanding />} />
      </Routes>
    );
  }

  // 웹뷰(앱) = 앱 (하단 4탭)
  return (
    <Routes>
      <Route path="/" element={<Layout><HomePage /></Layout>} />
      <Route path="/applications" element={<Layout><ApplicationsPage /></Layout>} />
      <Route path="/chat" element={<Layout><ChatPage /></Layout>} />
      <Route path="/my" element={<Layout><MyPage /></Layout>} />
      <Route path="/pricing" element={<Layout hideTab><PricingPage /></Layout>} />
      <Route path="/cert" element={<Layout hideTab><CertInfoPage /></Layout>} />
      <Route path="/request" element={<Layout hideTab><RequestPage /></Layout>} />
    </Routes>
  );
}
