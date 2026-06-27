import DataTable from "@/shared/components/data-table/DataTable";
import DataTableToolbar from "@/shared/components/data-table/DataTableToolbar";

import DataTableSearch from "@/shared/components/data-table/DataTableSearch";
import DataTableFilters from "@/shared/components/data-table/DataTableFilters";
import DataTableExport from "@/shared/components/data-table/DataTableExport";
import DataTableViewOptions from "@/shared/components/data-table/DataTableViewOptions";
import DataTableBulkActions from "@/shared/components/data-table/DataTableBulkActions";

import AddProductDialog from "../components/AddProductDialog";
import { productColumns } from "../components/product-columns";
import { useProducts } from "../hooks/useProducts";

export default function ProductsPage() {
  const { data = [], isLoading } = useProducts();

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      <DataTableToolbar title="Products">
        <AddProductDialog />
      </DataTableToolbar>

      <DataTable
        columns={productColumns}
        data={data}
        toolbar={
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <DataTableSearch
                value=""
                onChange={() => {}}
              />

              <DataTableFilters table={undefined as any} />
            </div>

            <div className="flex items-center gap-2">
              <DataTableBulkActions table={undefined as any} />

              <DataTableExport table={undefined as any} />

              <DataTableViewOptions table={undefined as any} />
            </div>
          </div>
        }
      />
    </div>
  );
}