import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { cn } from "@/shared/lib/utils";

type SidebarItemProps = {
  href: string;
  title: string;
  icon: React.ElementType;
};

export default function SidebarItem({
  href,
  title,
  icon: Icon,
}: SidebarItemProps) {
  const { t } = useTranslation();

  return (
    <NavLink
      to={href}
      className={({ isActive }) =>
        cn(
          "flex items-center gap-3 rounded-lg px-3 py-2 transition-colors",
          isActive
            ? "bg-primary text-primary-foreground"
            : "hover:bg-muted"
        )
      }
    >
      <Icon className="h-5 w-5" />

      <span>{t(title)}</span>
    </NavLink>
  );
}