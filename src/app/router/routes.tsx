import MainLayout from "@/layouts/MainLayout";

import DashboardPage from "@/features/dashboard/pages/DashboardPage";
import ProductsPage from "@/features/products/pages/ProductsPage";

export const routes = [
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
      {
        path: "products",
        element: <ProductsPage />,
      },
      {
      path: "products",
      element: <ProductsPage />,
    }
    ],
  },
];