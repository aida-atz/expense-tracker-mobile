import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    minHeight: 54,
    paddingVertical: 6,
  },

  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },

  information: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },

  title: {
    fontSize: 14,
    fontWeight: "600",
    lineHeight: 20,
  },

  subtitle: {
    fontSize: 11,
    lineHeight: 16,
  },

  amount: {
    fontSize: 14,
    fontWeight: "600",
    lineHeight: 20,
    textAlign: "right",
    flexShrink: 1,
    fontVariant: ["tabular-nums"],
  },
  pressed: {
    opacity: 0.65,
    transform: [
      {
        scale: 0.99,
      },
    ],
  },
});
