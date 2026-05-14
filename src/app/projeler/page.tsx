import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProjectsFilter from "@/components/projects/ProjectsFilter";
import {
  projectCategories,
  projects,
  publicInstitutions,
  referenceCompanies,
} from "@/data/projects";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Projeler ve Referans İşler | Yer Yapı Group",
  description:
    "Yer Yapı Group'un HES, karayolu, TEİAŞ, imar planı, zemin etüdü ve sondaj projelerindeki referans işlerini inceleyin.",
  alternates: {
    canonical: "https://www.yeryapigroup.com/projeler",
    languages: {
      "tr-TR": "https://www.yeryapigroup.com/projeler",
    },
  },
  openGraph: {
    title: "Projeler ve Referans İşler | Yer Yapı Group",
    description:
      "Yer Yapı Group'un HES, karayolu, TEİAŞ, imar planı, zemin etüdü ve sondaj projelerindeki referans işlerini inceleyin.",
    url: "https://www.yeryapigroup.com/projeler",
    type: "website",
    locale: "tr_TR",
    siteName: "Yer Yapı Group",
  },
  twitter: {
    card: "summary_large_image",
    title: "Projeler ve Referans İşler | Yer Yapı Group",
    description:
      "Yer Yapı Group'un HES, karayolu, TEİAŞ, imar planı, zemin etüdü ve sondaj projelerindeki referans işlerini inceleyin.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const categoryDescriptions: Record<string, string> = {
  "HES Projeleri": "HES ve enerji projelerine ait jeoteknik ve raporlama çalışmaları.",
  "Karayolu Projeleri": "Karayolu güzergahları ve altyapı projelerinde zemin etütleri.",
  "İmar Planına Esas Raporlar":
    "İmar planlarına temel oluşturan jeolojik-jeoteknik raporlar.",
  "TEİAŞ Projeleri": "Elektrik iletim hattı zemin etütleri ve ilgili çalışmalar.",
  "Diğer Projeler": "Sondaj, konut, hastane ve özel kapsamlı saha projeleri.",
};

export default function ProjectsPage() {
  const featuredProjects = projects.filter((project) => project.featured);

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="bg-gradient-to-br from-background via-background to-card py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
                Projeler ve Referans İşler
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">
                Yer Yapı Group, 2010 yılından bu yana jeolojik-jeoteknik etütler,
                zemin araştırmaları, sondaj çalışmaları ve jeofizik hizmetler
                kapsamında kamu kurumları ve özel sektör projelerinde görev almıştır.
              </p>
              <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold text-muted-foreground">
                {[
                  "2010’dan Beri",
                  "Kamu ve Özel Sektör Deneyimi",
                  "Enerji, Karayolu ve İmar Projeleri",
                  "Türkiye Geneli Saha Tecrübesi",
                ].map((badge) => (
                  <span
                    key={badge}
                    className="rounded-full border border-border/60 bg-background px-4 py-2"
                  >
                    {badge}
                  </span>
                ))}
              </div>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Button
                  asChild
                  className="bg-orange-primary text-orange-primary-foreground hover:bg-orange-hover"
                >
                  <Link href="/iletisim" aria-label="Teklif almak için iletişim sayfasına git">
                    Teklif Al
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-orange-primary text-orange-primary hover:bg-orange-primary hover:text-orange-primary-foreground"
                >
                  <Link href="/hizmetler" aria-label="Hizmetler sayfasina git">
                    Hizmetleri İncele
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-semibold text-foreground mb-8">
              Proje Deneyimimiz
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {projectCategories.map((category) => {
                const count = projects.filter((project) => project.category === category).length;

                return (
                  <div
                    key={category}
                    className="rounded-xl border border-border/50 bg-card p-6"
                  >
                    <h3 className="text-lg font-semibold text-foreground">
                      {category}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {categoryDescriptions[category]}
                    </p>
                    <p className="mt-4 text-2xl font-bold text-orange-primary">
                      {count}
                    </p>
                    <p className="text-xs text-muted-foreground">Proje</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-16 bg-card">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-semibold text-foreground mb-8">
              Öne Çıkan Projeler
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
              {featuredProjects.map((project) => (
                <article
                  key={project.id}
                  className="rounded-xl border border-border/50 bg-background p-6"
                >
                  <h3 className="text-base font-semibold text-foreground">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-xs uppercase tracking-wide text-muted-foreground">
                    {project.category}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-semibold text-foreground mb-8">
              Tüm Projeler
            </h2>
            <ProjectsFilter projects={projects} categories={projectCategories} />
          </div>
        </section>

        <section className="py-16 bg-card">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              Kamu Kurumları ve Özel Sektör Deneyimi
            </h2>
            <p className="text-muted-foreground mb-6 max-w-3xl">
              Yer Yapı Group, kamu kurumları ve özel sektör yatırımcılarına yüklenici
              ve alt yüklenici olarak hizmet vermiştir.
            </p>
            <div className="flex flex-wrap gap-2">
              {publicInstitutions.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-border/60 px-4 py-2 text-xs text-muted-foreground"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-semibold text-foreground mb-6">
              Referanslarımızdan Bazıları
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {referenceCompanies.map((company) => (
                <div
                  key={company.name}
                  className="rounded-lg border border-border/50 bg-card p-4 text-sm text-muted-foreground"
                >
                  {company.name}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-card">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-border/50 bg-background p-8 md:p-10">
              <div className="max-w-3xl">
                <h2 className="text-2xl md:text-3xl font-semibold text-foreground">
                  Benzer Bir Proje İçin Destek mi Arıyorsunuz?
                </h2>
                <p className="mt-4 text-muted-foreground">
                  Jeolojik-jeoteknik etüt, zemin araştırma sondajı, jeofizik ölçüm
                  veya imar planına esas rapor ihtiyaçlarınız için Yer Yapı Group
                  ile iletişime geçin.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row gap-4">
                  <Button
                    asChild
                    className="bg-orange-primary text-orange-primary-foreground hover:bg-orange-hover"
                  >
                    <Link href="/iletisim" aria-label="Teklif almak için iletişim sayfasına git">
                      Teklif Al
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="border-orange-primary text-orange-primary hover:bg-orange-primary hover:text-orange-primary-foreground"
                  >
                    <Link href="/iletisim" aria-label="İletişime geç">
                      İletişime Geç
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="border-orange-primary text-orange-primary hover:bg-orange-primary hover:text-orange-primary-foreground"
                  >
                    <Link href="/hizmetler" aria-label="Hizmetler sayfasına git">
                      Hizmetleri İncele
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
