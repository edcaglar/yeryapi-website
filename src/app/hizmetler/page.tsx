import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { serviceDetails } from "@/data/services";

export const metadata: Metadata = {
  title: "Hizmetler | Yer Yapı Group",
  description:
    "Yer Yapı Group'un jeolojik-jeoteknik etüt, zemin araştırması, sondaj, hidrojeoloji, maden sondajı ve jeofizik hizmetlerini inceleyin.",
  alternates: {
    canonical: "https://www.yeryapigroup.com/hizmetler",
    languages: {
      "tr-TR": "https://www.yeryapigroup.com/hizmetler",
    },
  },
  openGraph: {
    title: "Hizmetler | Yer Yapı Group",
    description:
      "Yer Yapı Group'un jeolojik-jeoteknik etüt, zemin araştırması, sondaj, hidrojeoloji, maden sondajı ve jeofizik hizmetlerini inceleyin.",
    url: "https://www.yeryapigroup.com/hizmetler",
    type: "website",
    locale: "tr_TR",
    siteName: "Yer Yapı Group",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hizmetler | Yer Yapı Group",
    description:
      "Yer Yapı Group'un jeolojik-jeoteknik etüt, zemin araştırması, sondaj, hidrojeoloji, maden sondajı ve jeofizik hizmetlerini inceleyin.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const categories = [
  "Jeolojik / Jeoteknik Hizmetler",
  "Jeofizik Hizmetler",
] as const;

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <nav className="text-xs text-muted-foreground mb-6" aria-label="Breadcrumb">
                <ol className="flex flex-wrap items-center gap-2">
                  <li>
                    <Link href="/" className="hover:text-orange-primary">
                      Ana Sayfa
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li className="text-foreground font-medium" aria-current="page">
                    Hizmetler
                  </li>
                </ol>
              </nav>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
                Hizmetler
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">
                Yer Yapı Group&apos;un jeolojik-jeoteknik ve jeofizik hizmetlerini
                detay sayfalarda inceleyebilirsiniz.
              </p>
            </div>
          </div>
        </section>

        {categories.map((category) => {
          const items = serviceDetails.filter((service) => service.category === category);

          return (
            <section key={category} className="py-16 bg-card">
              <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-8">
                  <h2 className="text-2xl font-semibold text-foreground">
                    {category}
                  </h2>
                  <div className="w-20 h-1 bg-orange-primary mt-4"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {items.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/hizmetler/${service.slug}`}
                      className="rounded-xl border border-border/50 bg-background p-6 hover:border-orange-primary/50 transition-colors"
                      aria-label={`${service.title} hizmetini incele`}
                    >
                      <h3 className="text-lg font-semibold text-foreground">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground">
                        {service.shortDescription}
                      </p>
                      <span className="mt-4 inline-flex text-sm font-semibold text-orange-primary">
                        Hizmeti İncele
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </main>
      <Footer />
    </div>
  );
}
