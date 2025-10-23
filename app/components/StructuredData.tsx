"use client";

export default function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Cross Ambiental",
    "description": "Serviços de desentupimento, controle de pragas, dedetização, limpeza e higienização. Atendimento 24 horas.",
    "url": "https://crossambiental.com.br",
    "telephone": "+55-17-98104-8717",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "BR",
      "addressRegion": "SP",
      "addressLocality": "Barretos"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "-20.5572",
      "longitude": "-48.5678"
    },
    "openingHours": "Mo-Su 00:00-23:59",
    "serviceArea": {
      "@type": "GeoCircle",
      "geoMidpoint": {
        "@type": "GeoCoordinates",
        "latitude": "-20.5572",
        "longitude": "-48.5678"
      },
      "geoRadius": "150000"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Serviços Ambientais",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Desentupimento",
            "description": "Serviços de desentupimento de pias, vasos sanitários, ralos e esgotos"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Controle de Pragas",
            "description": "Dedetização, desratização e controle de insetos"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Limpeza e Higienização",
            "description": "Limpeza de fossas, caixas d'água e higienização de ambientes"
          }
        }
      ]
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "reviewCount": "150"
    },
    "sameAs": [
      "https://www.facebook.com/crossambiental",
      "https://www.instagram.com/crossambiental",
      "https://wa.me/5517981048717"
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
