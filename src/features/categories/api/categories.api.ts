import { apiClient } from "@/shared/api";
import type { CategoriesResponse } from "./categories.api.types";

export const categoriesApi = {
  async getCategories(signal?: AbortSignal): Promise<CategoriesResponse> {
    const response = await apiClient.get<CategoriesResponse>("/categories", {
      signal,
    });
    return response.data;
  },
};
