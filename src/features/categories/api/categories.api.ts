import { apiClient } from "@/shared/api";
import type { CategoryDTO, CategoriesResponse } from "./categories.api.types";

export const categoriesApi = {
  async getCategories(signal?: AbortSignal): Promise<CategoryDTO[]> {
    const response = await apiClient.get<CategoriesResponse>("/categories", {
      signal,
    });
    return response.data.data.categories;
  },
};
