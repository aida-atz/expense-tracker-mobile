export type ToastVariant = "success" | "error" | "warning" | "info";

export type AppToastProps = {
  variant: ToastVariant;
  title: string;
  message?: string;
  onClose: () => void;
  reduceMotion?: boolean;
};
