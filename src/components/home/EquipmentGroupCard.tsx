import { EquipmentGroup } from "@/data/capacity";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface EquipmentGroupCardProps {
  group: EquipmentGroup;
}

export default function EquipmentGroupCard({ group }: EquipmentGroupCardProps) {
  return (
    <Card className="border-border/50 bg-card hover:border-orange-primary/30 transition-colors h-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold text-foreground">
          {group.title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          {group.description}
        </p>
        <ul className="space-y-3">
          {group.items.map((item) => (
            <li key={item.name} className="flex items-start gap-3">
              <span
                className="mt-1.5 h-2 w-2 rounded-full bg-orange-primary flex-shrink-0"
                aria-hidden="true"
              />
              <div className="flex-1">
                <span className="text-sm text-foreground block font-medium">
                  {item.count > 1 ? `${item.count} adet` : "1 adet"}{" "}
                  {item.name}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
