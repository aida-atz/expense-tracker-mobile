import { useQuery } from "@tanstack/react-query";
import { categoriesApi } from "../api/categories.api";
import type { CategoryType } from "../api/categories.api.types";

export const categoryKeys = {
  all: ["categories"] as const,
  lists: () => [...categoryKeys.all, "list"] as const,
  list: () => [...categoryKeys.lists(), "all"] as const,
  details: () => [...categoryKeys.all, "detail"] as const,
  detail: (id: string) => [...categoryKeys.details(), id] as const,
};

type UseCategoriesOptions = {
  type?: CategoryType;

  includeArchived?: boolean;
};

const FIVE_MINUTES = 5 * 60 * 1000;

export function useCategories({
  type,
  includeArchived = false,
}: UseCategoriesOptions = {}) {
  return useQuery({
    queryKey: categoryKeys.list(),

    queryFn: ({ signal }) => categoriesApi.getCategories(signal),

    staleTime: FIVE_MINUTES,

    select: (categories) =>
      categories.filter((category) => {
        if (!includeArchived && category.isArchived) {
          return false;
        }

        if (type && category.type !== type) {
          return false;
        }

        return true;
      }),
  });
}
