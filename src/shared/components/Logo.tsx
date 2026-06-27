export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground font-bold">
        C
      </div>

      <div>
        <h1 className="text-lg font-bold">
          Commerce Admin
        </h1>

        <p className="text-xs text-muted-foreground">
          E-Commerce Dashboard
        </p>
      </div>
    </div>
  );
}