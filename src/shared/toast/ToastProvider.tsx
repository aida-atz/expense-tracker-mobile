import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PropsWithChildren,
} from "react";

import { AccessibilityInfo, Platform, StyleSheet, View } from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AppToast } from "@/components/ui/AppToast";

import { useReducedMotion } from "@/hooks/useReducedMotion";

import { useTheme } from "@/shared/theme";

import type {
  ToastContextValue,
  ToastOptions,
  ToastState,
} from "./toast.types";

const DEFAULT_DURATION = 3500;

export const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: PropsWithChildren) {
  const { theme } = useTheme();

  const insets = useSafeAreaInsets();

  const reduceMotion = useReducedMotion();

  const nextId = useRef(0);

  const [toast, setToast] = useState<ToastState | null>(null);

  const showToast = useCallback((options: ToastOptions) => {
    nextId.current += 1;

    setToast({
      ...options,
      id: nextId.current,
    });
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  useEffect(() => {
    if (!toast) {
      return;
    }

    if (Platform.OS === "ios") {
      AccessibilityInfo.announceForAccessibility(
        [toast.title, toast.message].filter(Boolean).join(". "),
      );
    }

    const timer = setTimeout(() => {
      setToast((current) => (current?.id === toast.id ? null : current));
    }, toast.duration ?? DEFAULT_DURATION);

    return () => {
      clearTimeout(timer);
    };
  }, [toast]);

  const contextValue = useMemo(
    () => ({
      showToast,
      dismissToast,
    }),
    [showToast, dismissToast],
  );

  return (
    <ToastContext.Provider value={contextValue}>
      {children}

      {toast ? (
        <View
          pointerEvents="box-none"
          style={[
            styles.container,
            {
              top: insets.top + theme.spacing[3],

              paddingHorizontal: theme.spacing[4],
            },
          ]}
        >
          <AppToast
            key={toast.id}
            variant={toast.variant}
            title={toast.title}
            message={toast.message}
            onClose={dismissToast}
            reduceMotion={reduceMotion}
          />
        </View>
      ) : null}
    </ToastContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",

    left: 0,
    right: 0,

    zIndex: 1000,

    alignItems: "center",
  },
});
