import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  list: {
    flex: 1,
  },

  content: {
    flexGrow: 1,
    paddingBottom: 32,
  },

  header: {
    gap: 4,
    paddingBottom: 12,
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    lineHeight: 34,
  },

  subtitle: {
    fontSize: 13,
    lineHeight: 20,
  },

  separator: {
    height: 6,
  },

  skeletonContainer: {
    gap: 12,
    paddingTop: 16,
  },

  footer: {
    paddingVertical: 20,
    gap: 12,
  },

  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    paddingVertical: 40,
  },
});
