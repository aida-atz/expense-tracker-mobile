import { useQuery } from "@tanstack/react-query";
import { dashboardService } from "../services";
export const dashboardKeys = {
  all: ["dashboard"] as const,
  summary: () => ["dashboard", "summary"] as const,
};
export function useDashboardSummary() {
  return useQuery({
    queryKey: dashboardKeys.summary(),
    queryFn: ({ signal }) => dashboardService.getSummary(signal),
  });
}
