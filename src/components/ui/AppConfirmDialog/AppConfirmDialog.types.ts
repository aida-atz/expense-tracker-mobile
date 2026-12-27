import type { ReactNode } from "react";

import type { LucideIcon } from "lucide-react-native";

export type ConfirmDialogVariant = "default" | "destructive";

export type AppConfirmDialogProps = {
  visible: boolean;

  title: string;

  description?: string;

  variant?: ConfirmDialogVariant;

  icon?: LucideIcon;

  confirmLabel?: string;

  cancelLabel?: string;

  loading?: boolean;

  loadingText?: string;

  error?: string;

  onConfirm: () => void;

  onCancel: () => void;

  children?: ReactNode;
};
