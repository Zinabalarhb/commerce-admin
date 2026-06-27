import { Card, CardContent } from "@/shared/ui/card";

type Props = {
  title: string;
  value: string;
  change: string;
  icon: React.ElementType;
};

export default function StatCard({
  title,
  value,
  change,
  icon: Icon,
}: Props) {
  return (
    <Card className="rounded-2xl">
      <CardContent className="flex items-center justify-between p-6">
        <div>
          <p className="text-sm text-muted-foreground">
            {title}
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            {value}
          </h2>

          <span className="text-sm text-green-600">
            {change}
          </span>
        </div>

        <div className="rounded-xl bg-primary/10 p-4">
          <Icon className="h-8 w-8 text-primary" />
        </div>
      </CardContent>
    </Card>
  );
}