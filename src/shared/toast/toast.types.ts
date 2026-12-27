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
