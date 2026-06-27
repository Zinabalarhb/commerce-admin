import type { Table } from "@tanstack/react-table";
import { Button } from "@/shared/ui/button";

interface Props<TData> {
  table: Table<TData>;
}

export default function DataTablePagination<TData>({
  table,
}: Props<TData>) {
  return (
    <div className="flex items-center justify-between border-t p-4">

      <div className="text-sm text-muted-foreground">
        Selected{" "}
        {table.getFilteredSelectedRowModel().rows.length}
        {" "}of{" "}
        {table.getFilteredRowModel().rows.length}
      </div>

      <div className="flex items-center gap-2">

        <Button
          variant="outline"
          size="sm"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          Previous
        </Button>

        <span className="text-sm font-medium">
          Page{" "}
          {table.getState().pagination.pageIndex + 1}
          {" / "}
          {table.getPageCount()}
        </span>

        <Button
          variant="outline"
          size="sm"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          Next
        </Button>

      </div>

    </div>
  );
}