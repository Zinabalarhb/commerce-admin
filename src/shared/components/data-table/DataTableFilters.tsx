import type { Table } from "@tanstack/react-table";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";

type Props<TData> = {
  table: Table<TData>;
};

export default function DataTableFilters<TData>({
  table,
}: Props<TData>) {
  return (
    <div className="flex items-center gap-3">

      {table.getColumn("category") && (
        <Select
          onValueChange={(value) =>
            table
              .getColumn("category")
              ?.setFilterValue(
                value === "all" ? "" : value
              )
          }
        >
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Category" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="all">
              All Categories
            </SelectItem>

            <SelectItem value="cups">
              Cups
            </SelectItem>

            <SelectItem value="mugs">
              Mugs
            </SelectItem>

            <SelectItem value="accessories">
              Accessories
            </SelectItem>
          </SelectContent>
        </Select>
      )}

      {table.getColumn("status") && (
        <Select
          onValueChange={(value) =>
            table
              .getColumn("status")
              ?.setFilterValue(
                value === "all" ? "" : value
              )
          }
        >
          <SelectTrigger className="w-36">
            <SelectValue placeholder="Status" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="all">
              All Status
            </SelectItem>

            <SelectItem value="active">
              Active
            </SelectItem>

            <SelectItem value="draft">
              Draft
            </SelectItem>

            <SelectItem value="archived">
              Archived
            </SelectItem>
          </SelectContent>
        </Select>
      )}
    </div>
  );
}