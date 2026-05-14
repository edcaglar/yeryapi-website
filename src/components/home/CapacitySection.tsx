import {
  capacitySection,
  capacityMetrics,
  engineersStaff,
  fieldStaff,
  allEquipmentGroups,
} from "@/data/capacity";
import CapacityMetricCard from "./CapacityMetricCard";
import StaffCard from "./StaffCard";
import EquipmentGroupCard from "./EquipmentGroupCard";

export default function CapacitySection() {
  return (
    <section id="makine-parki-teknik-kadro" className="py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Başlık ve Açıklama */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {capacitySection.title.split(" ")[0]}{" "}
            <span className="text-orange-primary">
              {capacitySection.title.split(" ").slice(1).join(" ")}
            </span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
            {capacitySection.subtitle}
          </p>
          <div className="w-24 h-1 bg-orange-primary mx-auto mt-4"></div>
        </div>

        {/* Ana Mesaj */}
        <div className="bg-orange-primary/5 border border-orange-primary/20 rounded-lg p-6 md:p-8 mb-12 text-center">
          <p className="text-base md:text-lg text-foreground font-medium leading-relaxed">
            {capacitySection.mainMessage}
          </p>
        </div>

        {/* Sayısal Özet Kartları */}
        <div className="mb-16">
          <h3 className="text-xl md:text-2xl font-bold text-foreground mb-8 text-center">
            Kapasite Özeti
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
            {capacityMetrics.map((metric) => (
              <CapacityMetricCard key={metric.label} metric={metric} />
            ))}
          </div>
        </div>

        {/* Teknik Kadro Kartları */}
        <div className="mb-16">
          <h3 className="text-xl md:text-2xl font-bold text-foreground mb-8 text-center">
            Teknik Kadro
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <StaffCard staff={engineersStaff} />
            <StaffCard staff={fieldStaff} />
          </div>
        </div>

        {/* Makine / Ekipman Grupları */}
        <div>
          <h3 className="text-xl md:text-2xl font-bold text-foreground mb-8 text-center">
            Makine Parkı ve Ekipman
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allEquipmentGroups.map((group) => (
              <EquipmentGroupCard key={group.title} group={group} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
