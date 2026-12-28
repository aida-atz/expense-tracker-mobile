import { createContext, useContext } from "react";

import type { ToastVariant } from "@/components/ui/AppToast";

export type ToastOptions = {
  variant: ToastVariant;
  title: string;
  message?: string;
  duration?: number;
};

export type ToastState = ToastOptions & {
  id: number;
};

export type ToastContextValue = {
  showToast: (options: ToastOptions) => void;
  dismissToast: () => void;
};

export const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used within ToastProvider");
  }

  return context;
}
