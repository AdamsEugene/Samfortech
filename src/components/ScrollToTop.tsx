import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { ArrowUp } from "lucide-react";

export const ScrollToTop = () => {
  const { pathname } = useLocation();
  const [shown, setShown] = useState(false);

  // A new page starts at its top, not wherever the last one was left.
  // Braces matter: newer browsers return a promise here, and React would treat it as a cleanup.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname === "/") return null;

  return (
    <button
      title="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-8 right-8 w-12 h-12 bg-[#10c8be] text-[#04090d] rounded-md transition-all duration-300 z-40 ${
        shown ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0 pointer-events-none"
      }`}
    >
      <ArrowUp className="w-6 h-6 mx-auto" />
    </button>
  );
};
