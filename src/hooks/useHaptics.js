import { useCallback } from "react";

export default function useHaptics() {
  const vibrate = useCallback((duration = 20) => {
    if (typeof navigator !== "undefined" && navigator.vibrate) {
      navigator.vibrate(duration);
    }
  }, []);
  return { vibrate };
}
