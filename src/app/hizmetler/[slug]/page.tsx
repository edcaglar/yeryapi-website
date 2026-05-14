import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceGallery from "@/components/services/ServiceGallery";
import ServiceContent from "@/components/services/ServiceContent";
import ServiceEquipment from "@/components/services/ServiceEquipment";
import RelatedProjects from "@/components/services/RelatedProjects";
import ServiceCTA from "@/components/services/ServiceCTA";
import OtherServices from "@/components/services/OtherServices";
import { serviceDetails, serviceSlugMap } from "@/data/services";

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceDetails.map((service) => ({ slug: service.slug }));
}

type ServicePageProps = {
  params: { slug: string };
};

export function generateMetadata({ params }: ServicePageProps): Metadata {
  const service = serviceSlugMap[params.slug];
  if (!service) {
    return { title: "Hizmet Bulunamadi | Yer Yapı Group" };
  }

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
    },
    twitter: {
      title: service.seoTitle,
      description: service.seoDescription,
    },
  };
}

export default function ServicePage({ params }: ServicePageProps) {
  const service = serviceSlugMap[params.slug];

  if (!service) {
    notFound();
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <ServiceHero service={service} />
        <ServiceGallery service={service} />
        <ServiceContent service={service} />
        <ServiceEquipment service={service} />
        <RelatedProjects service={service} />
        <OtherServices service={service} />
        <ServiceCTA service={service} />
      </main>
      <Footer />
    </div>
  );
}
