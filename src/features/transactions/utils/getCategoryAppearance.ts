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

  switch (name.trim().toLowerCase()) {
    case "shopping":
      return {
        icon: ShoppingBag,
        backgroundColor: colors.category.shopping.background,
        iconColor: colors.category.shopping.foreground,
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
        backgroundColor: colors.category.food.background,
        iconColor: colors.category.food.foreground,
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
