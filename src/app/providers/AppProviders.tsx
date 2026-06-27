import type { ReactNode } from "react";
import { RouterProvider } from "react-router-dom";

import LanguageProvider from "./LanguageProvider";
import { router } from "@/app/router";

type Props = {
  children: ReactNode;
};

export default function AppProviders() {
  return (
    <LanguageProvider>
      <RouterProvider router={router} />
    </LanguageProvider>
  );
}