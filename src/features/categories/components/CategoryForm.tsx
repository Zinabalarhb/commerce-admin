import { useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import type { CreateCategoryCommand, CategoryDto, UpdateCategoryCommand } from "@/api/model";
import { usePostApiV1Categories, usePutApiV1CategoriesId } from "@/api/categories";

import FormTextField from "@/shared/components/form/FormTextField";
import { Button } from "@/shared/ui/button";

type Props = {
  onDone?: () => void;
  category?: CategoryDto | null;
};

export default function CategoryForm({ onDone, category }: Props) {
  const { t } = useTranslation();
  const isEdit = Boolean(category?.id);
  const form = useForm<CreateCategoryCommand>({ defaultValues: { name: category?.name ?? "" } });

  const createMutation = usePostApiV1Categories();
  const updateMutation = usePutApiV1CategoriesId();
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(values: CreateCategoryCommand) {
    setSubmitting(true);
    try {
      if (isEdit && category?.id) {
        const payload: UpdateCategoryCommand = { id: category.id, name: values.name };
        await updateMutation.mutateAsync({ id: category.id, data: payload } as any);
      } else {
        await createMutation.mutateAsync({ data: values } as any);
        form.reset();
      }

      onDone?.();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={form.handleSubmit(handleSubmit as any)}
      className="space-y-4"
    >
      <FormTextField control={form.control as any} name="name" label={t("categories.form.name")} />

      <div className="flex items-center gap-3">
        <Button type="submit" disabled={submitting}>
          {isEdit ? t("categories.update") : t("categories.new")}
        </Button>
        <Button type="button" variant="ghost" onClick={() => onDone?.()}>
          {t("common.cancel")}
        </Button>
      </div>
    </form>
  );
}
