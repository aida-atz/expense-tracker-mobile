import { useMemo, useState } from "react";
import { Pressable, View } from "react-native";
import { AppIcon, AppText } from "@/components/ui";
import { useTheme } from "@/shared/theme";
import { getCategoryAppearance } from "../../utils/getCategoryAppearance";
import { createSelectorStyles } from "./TransactionCategorySelector.styles";
import type { TransactionCategorySelectorProps } from "./TransactionCategorySelector.types";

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
