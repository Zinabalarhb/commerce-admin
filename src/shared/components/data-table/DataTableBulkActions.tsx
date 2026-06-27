import type { Table } from "@tanstack/react-table";

import { Trash2 } from "lucide-react";

import { Button } from "@/shared/ui/button";

type Props<TData> = {
  table: Table<TData>;
  onDelete?: (rows: TData[]) => void;
};

export default function DataTableBulkActions<TData>({
  table,
  onDelete,
}: Props<TData>) {
  const selectedRows = table
    .getFilteredSelectedRowModel()
    .rows.map((row) => row.original);

  if (!selectedRows.length) {
    return null;
  }

  return (
    <div className="flex items-center gap-2 rounded-lg border bg-muted p-2">

      <span className="text-sm">
        {selectedRows.length} selected
      </span>

      <Button
        size="sm"
        variant="destructive"
        onClick={() => onDelete?.(selectedRows)}
      >
        <Trash2 className="mr-2 h-4 w-4" />
        Delete
      </Button>

    </div>
  );
}