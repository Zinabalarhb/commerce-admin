import { Badge } from "@/shared/ui/badge";
import type { ProductStatus } from "../types/product";

type Props = {
  status: ProductStatus;
};

export default function ProductStatusBadge({ status }: Props) {
  switch (status) {
    case "active":
      return <Badge>Active</Badge>;

    case "draft":
      return <Badge variant="secondary">Draft</Badge>;

    case "archived":
      return <Badge variant="destructive">Archived</Badge>;

    default:
      return null;
  }
}