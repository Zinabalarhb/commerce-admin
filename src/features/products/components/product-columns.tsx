import type { ColumnDef } from "@tanstack/react-table";

import type { Product } from "../types/product";

import ProductStatusBadge from "./ProductStatusBadge";
import ProductRowActions from "./ProductRowActions";
import DataTableColumnHeader from "@/shared/components/data-table/DataTableColumnHeader";
import { Checkbox } from "@/shared/ui/checkbox";

export const productColumns: ColumnDef<Product>[] = [
  {
    id: "select",

    header: ({ table }) => (
      <Checkbox
        aria-label="Select all"
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) =>
          table.toggleAllPageRowsSelected(!!value)
        }
      />
    ),

    cell: ({ row }) => (
      <Checkbox
        aria-label="Select row"
        checked={row.getIsSelected()}
        onCheckedChange={(value) =>
          row.toggleSelected(!!value)
        }
      />
    ),

    enableSorting: false,
    enableHiding: false,
  },

  {
    accessorKey: "image",
    header: "",

    cell: ({ row }) => (
      <img
        src={row.original.image}
        alt={row.original.name}
        className="h-12 w-12 rounded-lg object-cover"
      />
    ),

    enableSorting: false,
  },

  {
    accessorKey: "name",

    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title="Product"
      />
    ),
  },

  {
    accessorKey: "sku",

    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title="SKU"
      />
    ),
  },

  {
    accessorKey: "category",

    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title="Category"
      />
    ),
  },

  {
    accessorKey: "price",

    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title="Price"
      />
    ),

    cell: ({ row }) => `$${row.original.price}`,
  },

  {
    accessorKey: "stock",

    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title="Stock"
      />
    ),
  },

  {
    accessorKey: "status",

    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title="Status"
      />
    ),

    cell: ({ row }) => (
      <ProductStatusBadge
        status={row.original.status}
      />
    ),
  },

  {
    id: "actions",

    cell: ({ row }) => (
      <ProductRowActions
        product={row.original}
      />
    ),

    enableSorting: false,
    enableHiding: false,
  },
];