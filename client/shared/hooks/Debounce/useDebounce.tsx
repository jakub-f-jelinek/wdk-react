import { useEffect, useState } from "react";

interface Props {
  text: string;
  delay: number;
}

export const useDebounce = (text: string, delay: number) => {
  const [debounceValue, setDebounceValue] = useState<string>("");

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebounceValue(text);
    }, delay);

    return () => clearTimeout(handler);
  }, [text, delay]);

  return debounceValue;
};
