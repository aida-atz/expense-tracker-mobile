import { useEffect, useState } from "react";

import { AccessibilityInfo } from "react-native";

export function useReducedMotion() {
  const [reduceMotion, setReduceMotion] = useState(true);

  useEffect(() => {
    let isActive = true;

    const subscription = AccessibilityInfo.addEventListener(
      "reduceMotionChanged",
      (enabled) => {
        if (isActive) {
          setReduceMotion(enabled);
        }
      },
    );

    AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => {
        if (isActive) {
          setReduceMotion(enabled);
        }
      })
      .catch(() => {});

    return () => {
      isActive = false;
      subscription.remove();
    };
  }, []);

  return reduceMotion;
}
