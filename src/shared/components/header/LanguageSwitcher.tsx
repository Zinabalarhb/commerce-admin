import { Languages } from "lucide-react";
import { Button } from "@/shared/ui/button";

export default function LanguageSwitcher() {
  return (
    <Button
      variant="ghost"
      size="icon"
    >
      <Languages className="h-5 w-5" />
    </Button>
  );
}