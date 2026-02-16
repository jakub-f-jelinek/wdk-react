import { useEffect, useRef, useState } from "react";

export function useWindowWidth(debounceDelay = 100) {
  const [width, setWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 0
  );

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    function handleResize() {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        setWidth(window.innerWidth);
      }, debounceDelay);
    }

    window.addEventListener("resize", handleResize);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      window.removeEventListener("resize", handleResize);
    };
  }, [debounceDelay]);

  return width;
}
