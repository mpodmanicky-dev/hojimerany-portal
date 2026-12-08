import { SITE_CONFIG } from "@/constants/site";

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface HowToStepItem {
  name: string;
  text: string;
}

export interface ItemListEntry {
  name: string;
  url: string;
  description?: string;
}

/**
 * Generuje Schema.org Organization / MedicalOrganization pre E-E-A-T a Agentic Search entity graph
 */
export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalOrganization",
    "@id": `${SITE_CONFIG.url}/#organization`,
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.description,
    areaServed: {
      "@type": "Country",
      name: "Slovakia",
    },
    parentOrganization: {
      "@type": "Organization",
      name: SITE_CONFIG.distributor.name,
      url: SITE_CONFIG.distributor.web,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Bajkalská 5/C",
        postalCode: "831 04",
        addressLocality: "Bratislava",
        addressCountry: "SK",
      },
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "pharmacovigilance",
      email: SITE_CONFIG.pharmacovigilance.email,
      telephone: SITE_CONFIG.pharmacovigilance.phone,
      availableLanguage: ["sk", "cs"],
    },
  };
}

/**
 * Generuje Schema.org WebSite pre rozpoznanie portálu a jazyka v Google Search / AI Mode
 */
export function generateWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_CONFIG.url}/#website`,
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    inLanguage: "sk-SK",
    description: SITE_CONFIG.description,
    publisher: {
      "@id": `${SITE_CONFIG.url}/#organization`,
    },
  };
}

/**
 * Generuje Schema.org BreadcrumbList pre vnútorné stránky a long-tail huby
 */
export function generateBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Generuje Schema.org ItemList pre prehľadové huby (AI Mode query fan-out mapovanie)
 */
export function generateItemListSchema(options: {
  name: string;
  description: string;
  items: ItemListEntry[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: options.name,
    description: options.description,
    numberOfItems: options.items.length,
    itemListElement: options.items.map((entry, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: entry.name,
      url: entry.url,
      ...(entry.description ? { description: entry.description } : {}),
    })),
  };
}

/**
 * Generuje Schema.org MedicalWebPage JSON-LD vrátane freshness & E-E-A-T signálov
 */
export function generateMedicalWebPageSchema(options: {
  title: string;
  description: string;
  url: string;
  datePublished?: string;
  dateModified?: string;
  about?: string[];
  mentions?: { name: string; url?: string }[];
  speakableSelectors?: string[];
}) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: options.title,
    headline: options.title,
    description: options.description,
    url: options.url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": options.url,
    },
    inLanguage: "sk-SK",
    datePublished: options.datePublished || "2026-03-10",
    dateModified: options.dateModified || "2026-12-08",
    lastReviewed: options.dateModified || "2026-12-08",
    reviewedBy: {
      "@type": "Organization",
      name: SITE_CONFIG.distributor.name,
      url: SITE_CONFIG.distributor.web,
    },
    publisher: {
      "@id": `${SITE_CONFIG.url}/#organization`,
    },
    medicalAudience: {
      "@type": "MedicalAudience",
      audienceType: "Pacienti, rodinní opatrovatelia a zdravotnícki pracovníci v SR",
    },
    aspect: options.about || [
      "Prvá pomoc pri popáleninách a odreninách",
      "Princíp moderného vlhkého hojenia",
      "Správna dezinfekcia bez poškodenia epitelu",
      "Starostlivosť o pooperačné rany, dekubity a jazvy",
    ],
  };

  if (options.mentions && options.mentions.length > 0) {
    schema.mentions = options.mentions.map((m) => ({
      "@type": "MedicalDevice",
      name: m.name,
      ...(m.url ? { url: m.url } : {}),
    }));
  }

  if (options.speakableSelectors && options.speakableSelectors.length > 0) {
    schema.speakable = {
      "@type": "SpeakableSpecification",
      cssSelector: options.speakableSelectors,
    };
  }

  return schema;
}

/**
 * Generuje Schema.org FAQPage pre long-tail vyhľadávania a AEO / AI Overviews
 */
export function generateFaqSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/**
 * Generuje Schema.org HowTo pre postupy prvej pomoci krok za krokom
 */
export function generateHowToSchema(options: {
  name: string;
  description: string;
  totalTime?: string;
  steps: HowToStepItem[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: options.name,
    description: options.description,
    totalTime: options.totalTime || "PT15M",
    step: options.steps.map((s, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: s.name,
      text: s.text,
    })),
  };
}

export interface ProductOfferItem {
  seller: string;
  price: number | string;
  priceCurrency?: string;
  url: string;
  availability?: string;
}

export interface ProductReviewItem {
  author: string;
  datePublished: string;
  reviewBody: string;
  ratingValue: number;
}

/**
 * Generuje Schema.org Product / MedicalDevice pre Google Rich Snippets a Agentic Search
 */
export function generateMedicalDeviceSchema(options: {
  name: string;
  description: string;
  brand: string;
  category: string;
  url: string;
  image?: string;
  sku?: string;
  gtin13?: string;
  mpn?: string;
  lowPrice?: number | string;
  highPrice?: number | string;
  priceCurrency?: string;
  offerCount?: number;
  offers?: ProductOfferItem[];
  aggregateRating?: {
    ratingValue: number | string;
    reviewCount: number;
    bestRating?: number | string;
    worstRating?: number | string;
  };
  reviews?: ProductReviewItem[];
}) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["Product", "MedicalDevice"],
    name: options.name,
    description: options.description,
    brand: {
      "@type": "Brand",
      name: options.brand,
    },
    category: options.category,
    url: options.url,
  };

  if (options.image) {
    schema.image = options.image;
  }

  if (options.sku) {
    schema.sku = options.sku;
  }

  if (options.gtin13) {
    schema.gtin13 = options.gtin13;
  }

  if (options.mpn) {
    schema.mpn = options.mpn;
  }

  if (options.lowPrice) {
    schema.offers = {
      "@type": "AggregateOffer",
      priceCurrency: options.priceCurrency || "EUR",
      lowPrice: options.lowPrice,
      highPrice: options.highPrice || options.lowPrice,
      offerCount: options.offerCount || (options.offers ? options.offers.length : 1),
      availability: "https://schema.org/InStock",
      offers: options.offers?.map((offer) => ({
        "@type": "Offer",
        price: offer.price,
        priceCurrency: offer.priceCurrency || "EUR",
        url: offer.url,
        availability: offer.availability || "https://schema.org/InStock",
        seller: {
          "@type": "Organization",
          name: offer.seller,
        },
      })),
    };
  } else {
    schema.offers = {
      "@type": "AggregateOffer",
      priceCurrency: "EUR",
      availability: "https://schema.org/InStock",
    };
  }

  if (options.aggregateRating) {
    schema.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: options.aggregateRating.ratingValue,
      reviewCount: options.aggregateRating.reviewCount,
      bestRating: options.aggregateRating.bestRating || "5",
      worstRating: options.aggregateRating.worstRating || "1",
    };
  }

  if (options.reviews && options.reviews.length > 0) {
    schema.review = options.reviews.map((rev) => ({
      "@type": "Review",
      author: {
        "@type": "Person",
        name: rev.author,
      },
      datePublished: rev.datePublished,
      reviewBody: rev.reviewBody,
      reviewRating: {
        "@type": "Rating",
        ratingValue: rev.ratingValue,
        bestRating: "5",
        worstRating: "1",
      },
    }));
  }

  return schema;
}
