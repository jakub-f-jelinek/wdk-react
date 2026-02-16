import { useEffect } from "react";

export const useEventListeners = (listeners: any) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();

      if (listeners[key]) {
        listeners[key](e);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [listeners]);
};

export const useClickOutside = (
  ref: React.RefObject<HTMLElement | null>,
  onClose: any
) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    const onClick = (e: MouseEvent) => {
      if (!ref.current) return;
      if (!ref.current.contains(e.target as Node)) {
        onClose();
      }
    };

    document.body.addEventListener("keydown", onKeyDown);
    document.body.addEventListener("mousedown", onClick);

    return () => {
      document.body.removeEventListener("keydown", onKeyDown);
      document.body.removeEventListener("mousedown", onClick);
    };
  }, [ref, onClose]);
};
