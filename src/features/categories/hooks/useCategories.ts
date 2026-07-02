import { useMemo } from "react";
import { useGetApiV1Categories } from "@/api/categories";
import type { CategoryQuery } from "../types/category-query";
import type { CategoryDto } from "@/api/model";

export function useCategories(query: CategoryQuery) {
  const queryResult = useGetApiV1Categories();

  const filteredCategories = useMemo(() => {
    const items = queryResult.data?.value ?? [];
    const search = query.search?.trim().toLowerCase();

    const filtered = search
      ? items.filter((item) =>
          item.name?.toLowerCase().includes(search)
        )
      : items;

    if (query.sortBy === "name") {
      return [...filtered].sort((a, b) => {
        const aValue = a.name ?? "";
        const bValue = b.name ?? "";
        if (aValue === bValue) return 0;
        const comparison = aValue.localeCompare(bValue);
        return query.sortDirection === "desc" ? -comparison : comparison;
      });
    }

    return filtered;
  }, [queryResult.data?.value, query.search, query.sortBy, query.sortDirection]);

  const totalCount = filteredCategories.length;
  const pageSize = query.pageSize > 0 ? query.pageSize : 10;
  const page = query.page > 0 ? query.page : 1;

  const pagedCategories = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredCategories.slice(start, start + pageSize);
  }, [filteredCategories, page, pageSize]);

  return {
    ...queryResult,
    data: {
      value: pagedCategories,
      totalCount,
      totalPages: Math.max(1, Math.ceil(totalCount / pageSize)),
    } as { value: CategoryDto[]; totalCount: number; totalPages: number },
  };
}
