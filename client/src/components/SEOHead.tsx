import { useEffect } from "react";
import { BUSINESS_INFO } from "@/const";

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonical?: string;
  schema?: object;
}

export default function SEOHead({
  title = "Bookkeeping Solutions of Delaware | Newark DE Bookkeeping Services",
  description = "Professional virtual bookkeeping services for Delaware businesses. QuickBooks ProAdvisor, payroll processing, and tax preparation support in Newark, Wilmington & Delaware Valley.",
  keywords = "bookkeeping services Newark Delaware, Delaware bookkeeping, QuickBooks ProAdvisor Delaware, virtual bookkeeping, payroll services Delaware, bookkeeping Elkton MD",
  canonical,
  schema
}: SEOHeadProps) {
  useEffect(() => {
    // Set title
    document.title = title;

    // Set or update meta tags
    const setMetaTag = (name: string, content: string, isProperty = false) => {
      const attribute = isProperty ? "property" : "name";
      let element = document.querySelector(`meta[${attribute}="${name}"]`);
      
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      
      element.setAttribute("content", content);
    };

    // Standard meta tags
    setMetaTag("description", description);
    setMetaTag("keywords", keywords);
    
    // Open Graph tags
    setMetaTag("og:title", title, true);
    setMetaTag("og:description", description, true);
    setMetaTag("og:type", "website", true);
    setMetaTag("og:locale", "en_US", true);
    
    // Twitter Card tags
    setMetaTag("twitter:card", "summary_large_image");
    setMetaTag("twitter:title", title);
    setMetaTag("twitter:description", description);

    // Canonical URL
    if (canonical) {
      let linkElement = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
      if (!linkElement) {
        linkElement = document.createElement("link");
        linkElement.rel = "canonical";
        document.head.appendChild(linkElement);
      }
      linkElement.href = canonical;
    }

    // Schema.org JSON-LD
    if (schema) {
      let scriptElement = document.querySelector('script[type="application/ld+json"]') as HTMLScriptElement;
      if (!scriptElement) {
        scriptElement = document.createElement("script");
        scriptElement.type = "application/ld+json";
        document.head.appendChild(scriptElement);
      }
      scriptElement.textContent = JSON.stringify(schema);
    }
  }, [title, description, keywords, canonical, schema]);

  return null;
}

// Helper function to generate LocalBusiness schema
export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": BUSINESS_INFO.legalName,
    "image": "/images/bookkeeping_solutions_logo.png",
    "@id": "https://www.bookkeepingsolutions-de.com",
    "url": "https://www.bookkeepingsolutions-de.com",
    "telephone": BUSINESS_INFO.phoneRaw,
    "email": BUSINESS_INFO.email,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": BUSINESS_INFO.address.street,
      "addressLocality": BUSINESS_INFO.address.city,
      "addressRegion": BUSINESS_INFO.address.state,
      "postalCode": BUSINESS_INFO.address.zip,
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 39.6068,
      "longitude": -75.8333
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "09:00",
      "closes": "17:00"
    },
    "sameAs": [
      BUSINESS_INFO.social.linkedin
    ],
    "priceRange": "$$",
    "areaServed": [
      {
        "@type": "City",
        "name": "Newark",
        "containedIn": {
          "@type": "State",
          "name": "Delaware"
        }
      },
      {
        "@type": "City",
        "name": "Wilmington",
        "containedIn": {
          "@type": "State",
          "name": "Delaware"
        }
      },
      {
        "@type": "State",
        "name": "Delaware"
      }
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Bookkeeping Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Virtual Bookkeeping Services"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "QuickBooks Setup and Training"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Payroll Processing"
          }
        }
      ]
    }
  };
}

// Helper function to generate FAQPage schema
export function getFAQSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
}

