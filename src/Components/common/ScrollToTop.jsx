import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant', // স্মুথ চাইলে 'smooth' দিতে পারো, তবে পেজ চেঞ্জের জন্য 'instant' সবচেয়ে ভালো
    });
  }, [pathname, search]);

  return null;
}