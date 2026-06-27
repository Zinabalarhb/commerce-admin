import type { ReactNode } from "react";

type Props = {
  title: string;
  description?: string;
  children?: ReactNode;
};

export default function DataTableToolbar({
  title,
  description,
  children,
}: Props) {
  return (
    <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <h1 className="text-3xl font-bold">{title}</h1>

        <p className="text-muted-foreground">
          {description ?? `Manage your ${title.toLowerCase()}`}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {children}
      </div>
    </div>
  );
}