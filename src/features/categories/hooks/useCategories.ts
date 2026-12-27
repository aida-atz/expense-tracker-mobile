import { useQuery } from "@tanstack/react-query";
import { categoriesService } from "../services";
import { categoryKeys } from "./categoryKeys";
import type { CategoryType } from "../api";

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

    queryFn: ({ signal }) => categoriesService.getCategories(signal),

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
