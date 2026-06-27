import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  FolderTree,
  Tag,
  BarChart3,
  Settings,
} from "lucide-react";

export const navigation = [
  {
    title: "navigation.dashboard",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    title: "navigation.products",
    href: "/products",
    icon: Package,
  },
  {
    title: "navigation.orders",
    href: "/orders",
    icon: ShoppingCart,
  },
  {
    title: "navigation.customers",
    href: "/customers",
    icon: Users,
  },
  {
    title: "navigation.categories",
    href: "/categories",
    icon: FolderTree,
  },
  {
    title: "navigation.coupons",
    href: "/coupons",
    icon: Tag,
  },
  {
    title: "navigation.analytics",
    href: "/analytics",
    icon: BarChart3,
  },
  {
    title: "navigation.settings",
    href: "/settings",
    icon: Settings,
  },
  {
  title: "Products",
  href: "/products",
  icon: Package,
}
];