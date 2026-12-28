import { useQuery } from "@tanstack/react-query";
import { dashboardApi } from "./api/dashboard.api";
export const dashboardKeys = {
  all: ["dashboard"] as const,
  summary: () => ["dashboard", "summary"] as const,
};
export function useDashboardSummary() {
  return useQuery({
    queryKey: dashboardKeys.summary(),
    queryFn: ({ signal }) => dashboardApi.getSummary(signal),
  });
}
