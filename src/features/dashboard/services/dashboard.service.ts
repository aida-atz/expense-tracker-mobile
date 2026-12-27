import { dashboardApi } from "../api";

import type { FinancialSummaryDTO } from "../api";

export const dashboardService = {
  async getSummary(signal?: AbortSignal): Promise<FinancialSummaryDTO> {
    const response = await dashboardApi.getSummary(signal);

    return response.data;
  },
};
