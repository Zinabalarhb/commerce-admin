import type { Table } from "@tanstack/react-table";

import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";

import { Button } from "@/shared/ui/button";

import { Settings2 } from "lucide-react";

type Props<TData> = {
  table: Table<TData>;
};

export default function DataTableViewOptions<TData>({
  table,
}: Props<TData>) {
  return (
    <DropdownMenu>

      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
        >
          <Settings2 className="mr-2 h-4 w-4" />
          Columns
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">

        {table
          .getAllColumns()
          .filter((column) => column.getCanHide())
          .map((column) => (
            <DropdownMenuCheckboxItem
              key={column.id}
              checked={column.getIsVisible()}
              onCheckedChange={(value) =>
                column.toggleVisibility(!!value)
              }
            >
              {column.id}
            </DropdownMenuCheckboxItem>
          ))}

      </DropdownMenuContent>

    </DropdownMenu>
  );
}