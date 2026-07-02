import type { CategoryDto } from "@/api/model";
import type { CategoryTableRow } from "../models/category-table";

export function mapCategoryToTableRow(
  category: CategoryDto
): CategoryTableRow {
  return {
    id: category.id ?? "",
    name: category.name ?? "",
  };
}
