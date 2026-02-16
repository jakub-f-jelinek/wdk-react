import { useEffect } from "react";

export function useKeyboardShortcuts(shortcuts: any) {
  useEffect(() => {
    const handleKeyDown = (e: any) => {
      const key = e.key.toLowerCase();

      if (shortcuts[key]) {
        // callback
        shortcuts[key](e);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [shortcuts]);
}
