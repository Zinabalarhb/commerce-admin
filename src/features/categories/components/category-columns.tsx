import type { ColumnDef } from "@tanstack/react-table";
import DataTableColumnHeader from "@/shared/components/data-table/DataTableColumnHeader";
import type { CategoryTableRow } from "../models/category-table";
import CategoryRowActions from "./CategoryRowActions";

export function getCategoryColumns(
  onEdit: (category: CategoryTableRow) => void,
  onDelete: (category: CategoryTableRow) => void
): ColumnDef<CategoryTableRow>[] {
  return [
    {
      id: "name",
      accessorKey: "name",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Category" />
      ),
    },
    {
      id: "actions",
      cell: ({ row }) => (
        <CategoryRowActions
          category={row.original}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ),
      enableSorting: false,
      enableHiding: false,
    },
  ];
}
