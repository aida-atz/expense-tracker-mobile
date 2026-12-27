import { apiClient } from "@/shared/api";

import type { FinancialSummaryResponse } from "./dashboard.api.types";

export const dashboardApi = {
  async getSummary(signal?: AbortSignal): Promise<FinancialSummaryResponse> {
    const response = await apiClient.get<FinancialSummaryResponse>(
      "/transactions/summary",
      {
        signal,
      },
    );

    return response.data;
  },
};
