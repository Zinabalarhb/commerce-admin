import type { Table } from "@tanstack/react-table";

import { Download } from "lucide-react";

import { Button } from "@/shared/ui/button";

type Props<TData> = {
  table: Table<TData>;
};

export default function DataTableExport<TData>({
  table,
}: Props<TData>) {
  const exportCSV = () => {
    const rows = table.getFilteredRowModel().rows;

    if (!rows.length) return;

    const data = rows.map((row) => row.original);

    const headers = Object.keys(data[0] as object);

    const csv = [
      headers.join(","),

      ...data.map((item) =>
        headers
          .map(
            (header) =>
              `"${String(
                (item as Record<string, unknown>)[header] ?? ""
              )}"`
          )
          .join(",")
      ),
    ].join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "export.csv";

    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={exportCSV}
    >
      <Download className="mr-2 h-4 w-4" />
      Export
    </Button>
  );
}