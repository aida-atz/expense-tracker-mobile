import { categoriesApi } from "../api";
import type { CategoryDTO } from "../api";

export const categoriesService = {
  async getCategories(signal?: AbortSignal): Promise<CategoryDTO[]> {
    const response = await categoriesApi.getCategories(signal);
    return response.data.categories;
  },
};
