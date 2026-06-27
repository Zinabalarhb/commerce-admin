import { navigation } from "@/shared/constants/navigation";
import SidebarItem from "./SidebarItem";

export default function SidebarNav() {
  return (
    <nav className="flex flex-col gap-2 p-4">
      {navigation.map((item) => (
        <SidebarItem
          key={item.href}
          {...item}
        />
      ))}
    </nav>
  );
}