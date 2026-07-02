import MainLayout from "@/layouts/MainLayout";

import DashboardPage from "@/features/dashboard/pages/DashboardPage";

import ProductsPage from "@/features/products/pages/ProductsPage";
import CreateProductPage from "@/features/products/pages/CreateProductPage";
import CategoriesPage from "@/features/categories/pages/CategoriesPage";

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
        path: "products/new",
        element: <CreateProductPage />,
      },

      {
        path: "categories",
        element: <CategoriesPage />,
      },
    ],
  },
];