import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Scroll the body or specific container to the top on route change
    document.body.scrollTop = 0;          // For older browsers
    document.documentElement.scrollTop = 0; // For modern browsers
    
    // You can also use window.scrollTo as a fallback
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export default ScrollToTop;
