/**
 * SEO Helper Functions
 * Merkezi metadata ve structured data yönetimi
 */

export const SITE_CONFIG = {
  name: "Yer Yapı Group",
  domain: "https://www.yeryapigroup.com",
  description:
    "Yer Yapı Group, 2010 yılından bu yana jeolojik-jeoteknik etütler, zemin araştırmaları, sondaj ve jeofizik ölçüm hizmetleri sunar.",
  locale: "tr_TR",
  email: "yer-yapi@outlook.com",
  phone: "+90 452 666 0045",
  address: {
    street: "Şarkiye Mah. Atatürk Bulvarı No: 190/5",
    city: "Altınordu",
    state: "Ordu",
    country: "TR",
  },
};

export const generateCanonical = (path: string): string => {
  return `${SITE_CONFIG.domain}${path}`;
};

export const createMetadata = (title: string, description: string, path: string) => {
  const canonical = generateCanonical(path);

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        "tr-TR": canonical,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_CONFIG.name,
      locale: SITE_CONFIG.locale,
      type: "website" as const,
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
};

export const createBreadcrumbSchema = (
  items: Array<{ name: string; url: string }>
) => {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
};

export const createOrganizationSchema = () => {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_CONFIG.domain}/#organization`,
    name: SITE_CONFIG.name,
    legalName:
      "YER YAPI SONDAJ JEOLOJİ JEOFİZİK İNŞAAT MÜHENDİSLİK MADEN ARAŞTIRMA SAN. TİC. LTD. ŞTİ",
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.domain,
    telephone: ["+90-538-882-2812", "+90-533-547-7295", "+90-452-666-00-45"],
    email: SITE_CONFIG.email,
    foundingDate: "2010",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.address.street,
      addressLocality: SITE_CONFIG.address.city,
      addressRegion: SITE_CONFIG.address.state,
      addressCountry: SITE_CONFIG.address.country,
    },
    sameAs: [
      // NOT ADDING FAKE SOCIAL PROFILES - Only add if they truly exist
    ],
  };
};

export const createServiceSchema = (
  serviceName: string,
  description: string
) => {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: serviceName,
    provider: {
      "@type": "LocalBusiness",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.domain,
    },
    description,
    areaServed: "TR",
  };
};
