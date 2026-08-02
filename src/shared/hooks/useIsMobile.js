import { useEffect, useState } from "react";

export function useIsMobile() {
  const media = "(max-width: 1024px)";
  const [isMobile, setIsMobile] = useState(window.matchMedia(media).matches);

  useEffect(() => {
    const mql = window.matchMedia(media);

    const handler = (e) => {
      setIsMobile(e.matches);
    };

    mql.addEventListener("change", handler);

    return () => mql.removeEventListener("change", handler);
  }, []);

  return isMobile;
}
