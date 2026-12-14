import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  const { pathname, search, key } = useLocation();

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const scrollNow = () => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    // তাৎক্ষণিক স্ক্রল
    scrollNow();

    // নতুন DOM রেন্ডার হওয়ার পরের ফ্রেমে আবার নিশ্চিত করা
    const rafId = requestAnimationFrame(scrollNow);
    const timerId = setTimeout(scrollNow, 50);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timerId);
    };
  }, [pathname, search, key]);

  return null;
}