import {
  BUSINESS,
  REVIEWS,
  SERVICES,
  SITE_URL,
  type GuideArticle,
  type ServiceItem,
} from "@/data/site-data";

const AUTO_REPAIR_ID = `${SITE_URL}/#autorepair`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export function buildHomeJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AutoRepair",
        "@id": AUTO_REPAIR_ID,
        name: BUSINESS.name,
        description:
          "Alanya Kestel'de tüm marka araçlar için periyodik bakım, arıza tespiti, beyin tamiri, şanzıman adaptasyonu, motor mekanik, fren, klima, lastik balans ve oto boya servisi.",
        url: SITE_URL,
        telephone: BUSINESS.phoneE164,
        email: BUSINESS.email,
        image: `${SITE_URL}/images/hero-workshop.jpg`,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/torgay-logo.png`,
          width: 956,
          height: 336,
        },
        priceRange: "₺₺",
        paymentAccepted: "Nakit, Kredi Kartı, Banka Kartı",
        currenciesAccepted: "TRY",
        address: {
          "@type": "PostalAddress",
          streetAddress: BUSINESS.streetAddress,
          addressLocality: BUSINESS.city,
          addressRegion: BUSINESS.region,
          postalCode: BUSINESS.postalCode,
          addressCountry: BUSINESS.country,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: BUSINESS.geo.latitude,
          longitude: BUSINESS.geo.longitude,
        },
        hasMap: BUSINESS.mapsUrl,
        sameAs: [BUSINESS.instagramHref, BUSINESS.mapsUrl],
        areaServed: BUSINESS.areaServed.map((place) => ({
          "@type": "City",
          name: place,
        })),
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "09:00",
            closes: "17:00",
          },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Oto Servis ve Bakım Hizmetleri",
          itemListElement: SERVICES.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.description,
              url: `${SITE_URL}/hizmetler/${service.id}`,
            },
          })),
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: BUSINESS.ratingValue,
          reviewCount: BUSINESS.reviewCount,
          bestRating: 5,
          worstRating: 1,
        },
        review: REVIEWS.map((item) => ({
          "@type": "Review",
          author: {
            "@type": "Person",
            name: item.author,
          },
          reviewRating: {
            "@type": "Rating",
            ratingValue: item.rating,
            bestRating: 5,
            worstRating: 1,
          },
          reviewBody: item.text,
        })),
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: BUSINESS.name,
        description: BUSINESS.tagline,
        inLanguage: "tr-TR",
        publisher: {
          "@id": AUTO_REPAIR_ID,
        },
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: "Torgay Otomotiv | Alanya Oto Tamir ve Bakım Servisi",
        isPartOf: {
          "@id": WEBSITE_ID,
        },
        about: {
          "@id": AUTO_REPAIR_ID,
        },
        inLanguage: "tr-TR",
      },
    ],
  };
}

export function buildServiceJsonLd(service: ServiceItem): Record<string, unknown> {
  const pageUrl = `${SITE_URL}/hizmetler/${service.id}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: service.title,
        serviceType: service.title,
        description: service.seoDescription,
        url: pageUrl,
        image: service.image ? `${SITE_URL}${service.image}` : `${SITE_URL}/images/og-torgay-otomotiv.png`,
        provider: {
          "@id": AUTO_REPAIR_ID,
          "@type": "AutoRepair",
          name: BUSINESS.name,
          telephone: BUSINESS.phoneE164,
          url: SITE_URL,
          address: {
            "@type": "PostalAddress",
            streetAddress: BUSINESS.streetAddress,
            addressLocality: BUSINESS.city,
            addressRegion: BUSINESS.region,
            postalCode: BUSINESS.postalCode,
            addressCountry: BUSINESS.country,
          },
        },
        areaServed: BUSINESS.areaServed.map((place) => ({
          "@type": "City",
          name: place,
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Ana Sayfa",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Hizmetler",
            item: `${SITE_URL}/#hizmetler`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: service.title,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: service.faq.map((entry) => ({
          "@type": "Question",
          name: entry.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: entry.answer,
          },
        })),
      },
    ],
  };
}

export function buildGuideJsonLd(article: GuideArticle): Record<string, unknown> {
  const pageUrl = `${SITE_URL}/rehber/${article.id}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline: article.title,
        description: article.seoDescription,
        image: `${SITE_URL}${article.image}`,
        datePublished: article.publishedAt,
        dateModified: article.updatedAt,
        inLanguage: "tr-TR",
        articleSection: article.category,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": pageUrl,
        },
        author: {
          "@type": "Organization",
          "@id": AUTO_REPAIR_ID,
          name: BUSINESS.name,
          url: SITE_URL,
        },
        publisher: {
          "@type": "Organization",
          "@id": AUTO_REPAIR_ID,
          name: BUSINESS.name,
          logo: {
            "@type": "ImageObject",
            url: `${SITE_URL}/images/torgay-logo.png`,
            width: 956,
            height: 336,
          },
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Ana Sayfa",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Araç Bakım Rehberi",
            item: `${SITE_URL}/#rehber`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: article.title,
            item: pageUrl,
          },
        ],
      },
    ],
  };
}
