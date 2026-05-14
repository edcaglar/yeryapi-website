import { CapacityMetric } from "@/data/capacity";

interface CapacityMetricCardProps {
  metric: CapacityMetric;
}

export default function CapacityMetricCard({ metric }: CapacityMetricCardProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center p-6 bg-card rounded-lg border border-border/50 hover:border-orange-primary/30 transition-colors">
      <div className="text-4xl md:text-5xl font-bold text-orange-primary mb-2">
        {metric.value}
      </div>
      <div className="text-sm md:text-base font-semibold text-foreground mb-2">
        {metric.label}
      </div>
      {metric.note && (
        <div className="text-xs text-muted-foreground">
          {metric.note}
        </div>
      )}
    </div>
  );
}
