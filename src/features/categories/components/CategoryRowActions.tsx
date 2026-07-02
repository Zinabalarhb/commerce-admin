import { useTranslation } from "react-i18next";
import { Button } from "@/shared/ui/button";
import type { CategoryTableRow } from "../models/category-table";

type Props = {
  category: CategoryTableRow;
  onEdit: (category: CategoryTableRow) => void;
  onDelete: (category: CategoryTableRow) => void;
};

export default function CategoryRowActions({
  category,
  onEdit,
  onDelete,
}: Props) {
  const { t } = useTranslation();

  return (
    <div className="flex gap-2">
      <Button
        size="sm"
        variant="outline"
        onClick={() => onEdit(category)}
      >
        {t("common.edit")}
      </Button>
      <Button
        size="sm"
        variant="ghost"
        onClick={() => onDelete(category)}
      >
        {t("common.delete")}
      </Button>
    </div>
  );
}
