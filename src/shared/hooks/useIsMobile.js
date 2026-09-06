import { useEffect, useState } from "react";

export function useIsMobile() {
  const media = "(max-width: 1024px)";

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia(media).matches : false
  );

  useEffect(() => {
    const mql = window.matchMedia(media);

    const handler = (e) => {
      setIsMobile(e.matches);
    };

    setIsMobile(mql.matches);

    mql.addEventListener("change", handler);

    return () => {
      mql.removeEventListener("change", handler);
    };
  }, []);

  return isMobile;
}
