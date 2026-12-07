import { useEffect, useRef, useState } from "react";

/** True once the marker placed after the hero has scrolled above the screen (for the sticky phone action). */
export function useHeroOutOfView() {
  const heroEndRef = useRef<HTMLDivElement>(null);
  const [out, setOut] = useState(false);
  useEffect(() => {
    const el = heroEndRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setOut(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      {
        threshold: 0,
      },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return { heroEndRef, out };
}
