import { apiClient } from "@/shared/api";

import type { FinancialSummaryDTO, FinancialSummaryResponse } from "./dashboard.api.types";

export const dashboardApi = {
  async getSummary(signal?: AbortSignal): Promise<FinancialSummaryDTO> {
    const response = await apiClient.get<FinancialSummaryResponse>(
      "/transactions/summary",
      {
        signal,
      },
    );

    return response.data.data;
  },
};
