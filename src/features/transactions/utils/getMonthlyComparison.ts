export type MonthlyComparison = {
  direction:
    | "increase"
    | "decrease"
    | "unchanged"
    | "no-activity"
    | "no-baseline"
    | "unavailable";

  percentage: number | null;
};

export function getMonthlyComparison(
  currentAmount: string,
  previousAmount?: string,
): MonthlyComparison {
  if (
    previousAmount === undefined ||
    !currentAmount.trim() ||
    !previousAmount.trim()
  ) {
    return {
      direction: "unavailable",
      percentage: null,
    };
  }

  const current = Number(currentAmount);

  const previous = Number(previousAmount);

  if (
    !Number.isFinite(current) ||
    !Number.isFinite(previous) ||
    current < 0 ||
    previous < 0
  ) {
    return {
      direction: "unavailable",
      percentage: null,
    };
  }

  if (current === 0 && previous === 0) {
    return {
      direction: "no-activity",
      percentage: null,
    };
  }

  if (previous === 0) {
    return {
      direction: "no-baseline",
      percentage: null,
    };
  }

  if (current === previous) {
    return {
      direction: "unchanged",
      percentage: 0,
    };
  }

  const percentage = (Math.abs(current - previous) / previous) * 100;

  return {
    direction: current > previous ? "increase" : "decrease",

    percentage,
  };
}
