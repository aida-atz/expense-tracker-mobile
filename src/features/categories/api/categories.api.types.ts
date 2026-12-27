export type CategoryType = "INCOME" | "EXPENSE";

export type CategoryDTO = {
  id: string;
  name: string;
  type: CategoryType;
  isDefault: boolean;
  isArchived: boolean;
  userId: string | null;
  createdAt: string;
};

export type CategoriesData = {
  categories: CategoryDTO[];
};

export type CategoriesResponse = {
  status: "success";
  data: CategoriesData;
};
