import { ArrowUpDown } from "lucide-react";
import { Button } from "@/shared/ui/button";
import type { Column } from "@tanstack/react-table";

interface Props<TData, TValue> {
  column: Column<TData, TValue>;
  title: string;
}

export default function DataTableColumnHeader<TData, TValue>({
  column,
  title,
}: Props<TData, TValue>) {
  return (
    <Button
      variant="ghost"
      className="h-8 px-2"
      onClick={() =>
        column.toggleSorting(column.getIsSorted() === "asc")
      }
    >
      {title}
      <ArrowUpDown className="ml-2 h-4 w-4" />
    </Button>
  );
}