import type { Theme } from "@/shared/theme";
import type { LucideIcon } from "lucide-react-native";
import ArrowDownLeft from "lucide-react-native/icons/arrow-down-left";
import ArrowUpRight from "lucide-react-native/icons/arrow-up-right";
import BriefcaseBusiness from "lucide-react-native/icons/briefcase-business";
import Car from "lucide-react-native/icons/car";
import Coffee from "lucide-react-native/icons/coffee";
import House from "lucide-react-native/icons/house";
import ShoppingBag from "lucide-react-native/icons/shopping-bag";
import Wallet from "lucide-react-native/icons/wallet";

type CategoryAppearance = {
  icon: LucideIcon;
  backgroundColor: string;
  iconColor: string;
};

export function getCategoryAppearance(
  name: string,
  type: "INCOME" | "EXPENSE",
  theme: Theme,
): CategoryAppearance {
  const { colors } = theme;
  const isDark = theme.mode === "dark";

  switch (name.trim().toLowerCase()) {
    case "shopping":
      return {
        icon: ShoppingBag,
        backgroundColor: isDark ? "#393150" : "#EDE8FA",
        iconColor: isDark ? "#D5C6FF" : "#7654B5",
      };

    case "transportation":
      return {
        icon: Car,
        backgroundColor: colors.feedback.info.background,
        iconColor: colors.feedback.info.foreground,
      };

    case "food":
      return {
        icon: Coffee,
        backgroundColor: isDark ? "#483821" : "#FFF2DA",
        iconColor: isDark ? "#FFD28B" : "#99600B",
      };

    case "rent":
      return {
        icon: House,
        backgroundColor: colors.feedback.error.background,
        iconColor: colors.feedback.error.foreground,
      };

    case "freelance":
      return {
        icon: BriefcaseBusiness,
        backgroundColor: colors.feedback.info.background,
        iconColor: colors.feedback.info.foreground,
      };

    case "salary":
      return {
        icon: Wallet,
        backgroundColor: colors.financial.incomeBackground,
        iconColor: colors.financial.income,
      };

    default:
      return type === "INCOME"
        ? {
            icon: ArrowDownLeft,
            backgroundColor: colors.financial.incomeBackground,
            iconColor: colors.financial.income,
          }
        : {
            icon: ArrowUpRight,
            backgroundColor: colors.financial.expenseBackground,
            iconColor: colors.financial.expense,
          };
  }
}
