import { Bell } from "lucide-react";
import { Button } from "@/shared/ui/button";

export default function Notifications() {
  return (
    <Button
      variant="ghost"
      size="icon"
    >
      <Bell className="h-5 w-5" />
    </Button>
  );
}