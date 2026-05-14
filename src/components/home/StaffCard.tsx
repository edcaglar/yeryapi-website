import { StaffCategory } from "@/data/capacity";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface StaffCardProps {
  staff: StaffCategory;
}

export default function StaffCard({ staff }: StaffCardProps) {
  return (
    <Card className="border-border/50 bg-card hover:border-orange-primary/30 transition-colors">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold text-foreground">
          {staff.title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          {staff.description}
        </p>
        <ul className="space-y-3">
          {staff.items.map((item) => (
            <li
              key={item.title}
              className="flex items-center justify-between text-sm"
            >
              <span className="text-foreground font-medium">{item.title}</span>
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-orange-primary/10 text-orange-primary font-bold">
                {item.count}
              </span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
