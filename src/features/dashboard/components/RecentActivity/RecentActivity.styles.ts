import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    lineHeight: 22,
  },
  viewAllButton: {
    minHeight: 44,
    minWidth: 64,
    alignItems: "flex-end",
    justifyContent: "center",
  },
  viewAllText: {
    fontSize: 12,
    fontWeight: "600",
    lineHeight: 18,
  },

  pressed: {
    opacity: 0.6,
  },
  list: {
    gap: 7,
  },
  skeletonRow: {
    minHeight: 54,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  skeletonIcon: {
    borderRadius: 14,
  },
  skeletonInformation: {
    flex: 1,
    gap: 6,
  },
  refreshError: {
    gap: 8,
  },
});
