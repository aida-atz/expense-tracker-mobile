import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,

    minHeight: 64,

    alignItems: "center",
    justifyContent: "center",

    paddingHorizontal: 2,
    paddingVertical: 8,

    position: "relative",
  },

  content: {
    alignItems: "center",
    justifyContent: "center",

    gap: 4,

    width: "100%",
  },

  iconContainer: {
    width: 28,
    height: 28,

    alignItems: "center",
    justifyContent: "center",
  },

  label: {
    fontSize: 11,
    lineHeight: 16,

    textAlign: "center",
  },

  indicator: {
    position: "absolute",

    top: 0,

    width: 24,
    height: 3,

    borderRadius: 999,
  },
});
