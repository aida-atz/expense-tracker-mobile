import { useMemo, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { AppIcon, AppText } from "@/components/ui";
import { useTheme, type Theme } from "@/shared/theme";
import { getCategoryAppearance } from "../utils/getCategoryAppearance";
import type { CategoryDTO } from "@/features/categories";

export type TransactionCategorySelectorProps = {
  categories: readonly Pick<CategoryDTO, "id" | "name" | "type">[];
  value: string | null;
  onChange: (id: string) => void;
  disabled?: boolean;
  error?: string;
};

export function TransactionCategorySelector({
  categories,
  value,
  onChange,
  disabled = false,
  error,
}: TransactionCategorySelectorProps) {
  const { theme } = useTheme();
  const styles = useMemo(() => createSelectorStyles(theme), [theme]);
  const [width, setWidth] = useState(0);
  const columns = width === 0 || width >= 320 ? 4 : width >= 240 ? 3 : 2;

  return (
    <View style={styles.container}>
      <View
        accessibilityRole="radiogroup"
        accessibilityLabel="Category"
        style={styles.grid}
        onLayout={({ nativeEvent }) => setWidth(nativeEvent.layout.width)}
      >
        {categories.map(({ id, name, type }) => {
          const selected = id === value;
          const appearance = getCategoryAppearance(name, type, theme);

          return (
            <Pressable
              key={id}
              accessibilityRole="radio"
              accessibilityLabel={name}
              accessibilityState={{ checked: selected, disabled }}
              disabled={disabled}
              onPress={() => {
                if (!selected) onChange(id);
              }}
              style={({ pressed }) => [
                styles.option,
                { width: `${100 / columns}%` as const },
                pressed && styles.pressed,
                disabled && styles.disabled,
              ]}
            >
              <View
                style={[
                  styles.icon,
                  { backgroundColor: appearance.backgroundColor },
                  selected && styles.selected,
                ]}
              >
                <AppIcon
                  icon={appearance.icon}
                  size={23}
                  colorOverride={appearance.iconColor}
                />
              </View>
              <AppText
                numberOfLines={2}
                style={[styles.label, selected && styles.selectedLabel]}
              >
                {name}
              </AppText>
            </Pressable>
          );
        })}
      </View>
      {error ? (
        <AppText color="error" variant="caption" accessibilityLiveRegion="polite">
          {error}
        </AppText>
      ) : null}
    </View>
  );
}

function createSelectorStyles(theme: Theme) {
  return StyleSheet.create({
    container: { gap: theme.spacing[2] },
    grid: {
      flexDirection: "row",
      flexWrap: "wrap",
      rowGap: theme.spacing[4],
    },
    option: {
      alignItems: "center",
      gap: theme.spacing[2],
      paddingHorizontal: theme.spacing[1],
      paddingVertical: theme.spacing[1],
    },
    icon: {
      width: theme.spacing[12],
      height: theme.spacing[12],
      borderRadius: theme.radius.lg,
      borderWidth: 2,
      borderColor: "transparent",
      alignItems: "center",
      justifyContent: "center",
    },
    selected: { borderColor: theme.colors.border.focus },
    label: {
      ...theme.typography.caption,
      textAlign: "center",
      color: theme.colors.text.secondary,
      width: "100%",
    },
    selectedLabel: {
      color: theme.colors.text.primary,
      fontFamily: theme.typography.h2.fontFamily,
    },
    pressed: { opacity: 0.72 },
    disabled: { opacity: 0.5 },
  });
}
