import type { Theme } from "@/shared/theme";
import { StyleSheet } from "react-native";
import type { ModalSize } from "./AppModal.types";
type ModalSizeConfig = {
  maxWidth: number;
  padding: number;
  borderRadius: number;
  gap: number;
};
export function getModalSizes(theme: Theme) {
  return {
    sm: {
      maxWidth: 320,
      padding: theme.spacing[4],
      borderRadius: theme.radius.xl,
      gap: theme.spacing[3],
    },

    md: {
      maxWidth: 420,
      padding: theme.spacing[6],
      borderRadius: theme.radius["2xl"],
      gap: theme.spacing[4],
    },

    lg: {
      maxWidth: 560,
      padding: theme.spacing[6],
      borderRadius: theme.radius["2xl"],
      gap: theme.spacing[4],
    },

    xl: {
      maxWidth: 720,
      padding: theme.spacing[8],
      borderRadius: theme.radius["3xl"],
      gap: theme.spacing[6],
    },
  } as const satisfies Record<ModalSize, ModalSizeConfig>;
}
export function createModalStyles(theme: Theme) {
  return StyleSheet.create({
    overlay: {
      flex: 1,
    },

    backdrop: {
      position: "absolute",
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      backgroundColor: theme.colors.overlay.backdrop,
    },

    safeArea: {
      flex: 1,
    },

    keyboardContainer: {
      flex: 1,
    },

    centerContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      padding: theme.spacing[4],
    },

    panel: {
      width: "100%",
      maxHeight: "100%",
      flexShrink: 1,
      backgroundColor: theme.colors.surface.card,
    },

    header: {
      flexShrink: 0,
      flexDirection: "row",
      alignItems: "flex-start",
      gap: theme.spacing[3],
    },

    headerContent: {
      flex: 1,
      minWidth: 0,
      gap: theme.spacing[1],
    },

    body: {
      flexGrow: 0,
      flexShrink: 1,
      minHeight: 0,
    },

    bodyContent: {
      gap: theme.spacing[3],
    },

    footer: {
      flexShrink: 0,
      gap: theme.spacing[3],
    },
  });
}
