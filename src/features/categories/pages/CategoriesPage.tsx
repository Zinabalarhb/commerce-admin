import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";

import DataTable from "@/shared/components/data-table/DataTable";
import PageHeader from "@/shared/components/PageHeader";
import { Button } from "@/shared/ui/button";
import { useCategories } from "../hooks/useCategories";
import { getCategoryColumns } from "../components/category-columns";
import { mapCategoryToTableRow } from "../mappers/category.mapper";
import type { CategoryDto } from "@/api/model";
import { useDeleteApiV1CategoriesId } from "@/api/categories";
import CategoryForm from "../components/CategoryForm";
import { Dialog, DialogContent, DialogClose } from "@/shared/ui/dialog";

export default function CategoriesPage() {
  const { t } = useTranslation();
  const [query, setQuery] = useState({
    search: "",
    page: 1,
    pageSize: 10,
    sortBy: undefined as string | undefined,
    sortDirection: undefined as "asc" | "desc" | undefined,
  });
  const [showNew, setShowNew] = useState(false);
  const [editingCategory, setEditingCategory] = useState<CategoryDto | null>(null);
  const [deletingCategory, setDeletingCategory] = useState<CategoryDto | null>(null);

  const { data, isLoading, refetch } = useCategories(query);
  const deleteMutation = useDeleteApiV1CategoriesId();

  const categories = useMemo(
    () => data?.value?.map(mapCategoryToTableRow) ?? [],
    [data?.value]
  );

  const totalCount = Number(data?.totalCount ?? 0);
  const totalPages = Number(data?.totalPages ?? 0);

  const columns = useMemo(
    () =>
      getCategoryColumns(
        (category) => setEditingCategory({ id: category.id, name: category.name }),
        (category) => setDeletingCategory({ id: category.id, name: category.name })
      ),
    []
  );

  return (
    <div className="space-y-8">
      <PageHeader
        title={t("navigation.categories")}
        description={t("categories.description")}
        action={
          <Button asChild size="lg" className="h-12 rounded-2xl px-5 shadow-sm">
            <Link to="#" onClick={(event) => {
              event.preventDefault();
              setShowNew(true);
            }}>
              <Plus className="mr-2 h-5 w-5" />
              {t("categories.new")}
            </Link>
          </Button>
        }
      />

      <DataTable
        columns={columns}
        data={categories}
        loading={isLoading}
        page={query.page}
        pageSize={query.pageSize}
        totalPages={totalPages}
        totalCount={totalCount}
        search={query.search}
        onSearchChange={(search) =>
          setQuery((prev) => ({ ...prev, search, page: 1 }))
        }
        onPageChange={(page) => setQuery((prev) => ({ ...prev, page }))}
        onPageSizeChange={(pageSize) =>
          setQuery((prev) => ({ ...prev, pageSize, page: 1 }))
        }
        onSortingChange={(sortBy, sortDirection) =>
          setQuery((prev) => ({ ...prev, sortBy, sortDirection }))
        }
        toolbar={
          <div className="flex flex-wrap items-center gap-2">
            <Button onClick={() => setShowNew(true)}>
              {t("categories.new")}
            </Button>
          </div>
        }
      />

      {showNew && (
        <div className="mb-6 w-full max-w-md">
          <CategoryForm
            onDone={() => {
              setShowNew(false);
              refetch();
            }}
          />
        </div>
      )}

      <Dialog
        open={Boolean(editingCategory)}
        onOpenChange={(open) => !open && setEditingCategory(null)}
      >
        <DialogContent>
          <div className="p-4">
            <h3 className="mb-4 text-lg font-semibold">{t("categories.edit")}</h3>
            <CategoryForm
              category={editingCategory ?? undefined}
              onDone={() => {
                refetch();
                setEditingCategory(null);
              }}
            />
          </div>
        </DialogContent>
      </Dialog>

      <Dialog
        open={Boolean(deletingCategory)}
        onOpenChange={(open) => !open && setDeletingCategory(null)}
      >
        <DialogContent>
          <div className="p-4">
            <h3 className="mb-2 text-lg font-semibold">{t("categories.confirmDelete")}</h3>
            <p className="mb-4 text-sm text-muted-foreground">{t("categories.deleteWarning")}</p>
            <div className="flex justify-end gap-2">
              <DialogClose asChild>
                <Button variant="ghost">{t("common.cancel")}</Button>
              </DialogClose>
              <DialogClose asChild>
                <Button
                  variant="destructive"
                  onClick={async () => {
                    if (!deletingCategory?.id) return;
                    await deleteMutation.mutateAsync({ id: deletingCategory.id });
                    refetch();
                    setDeletingCategory(null);
                  }}
                >
                  {t("common.delete")}
                </Button>
              </DialogClose>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
