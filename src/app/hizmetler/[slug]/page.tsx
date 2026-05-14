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
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const service = serviceSlugMap[resolvedParams.slug];
  if (!service) {
    return { title: "Hizmet Bulunamadi | Yer Yapı Group" };
  }

  const canonical = `https://www.yeryapigroup.com/hizmetler/${resolvedParams.slug}`;

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: {
      canonical,
      languages: {
        "tr-TR": canonical,
      },
    },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      url: canonical,
      type: "article",
      locale: "tr_TR",
    },
    twitter: {
      card: "summary_large_image",
      title: service.seoTitle,
      description: service.seoDescription,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const resolvedParams = await params;
  const service = serviceSlugMap[resolvedParams.slug];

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
