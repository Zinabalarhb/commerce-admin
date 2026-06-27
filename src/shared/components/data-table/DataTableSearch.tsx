import { Search } from "lucide-react";
import { Input } from "@/shared/ui/input";

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function DataTableSearch({
  value,
  onChange,
}: Props) {
  return (
    <div className="relative max-w-sm">

      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

      <Input
        value={value}
        placeholder="Search products..."
        className="pl-10"
        onChange={(e) =>
          onChange(e.target.value)
        }
      />

    </div>
  );
}