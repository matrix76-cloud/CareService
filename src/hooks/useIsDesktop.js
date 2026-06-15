import { useEffect, useState } from 'react';

// PC/모바일 분기 (기본 1024px 이상 = PC)
export function useIsDesktop(breakpoint = 1024) {
  const get = () => typeof window !== 'undefined' && window.innerWidth >= breakpoint;
  const [isDesktop, setIsDesktop] = useState(get);
  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= breakpoint);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [breakpoint]);
  return isDesktop;
}
