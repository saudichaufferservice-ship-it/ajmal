import React from 'react';

type SchemaType =
  | 'LocalBusiness'
  | 'TaxiService'
  | 'Service'
  | 'FAQPage'
  | 'BreadcrumbList'
  | 'BlogPosting'
  | 'Person'
  | 'Organization'
  | 'WebPage';

export default function Schema({ type, data }: { type: SchemaType; data: Record<string, unknown> }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": type,
    ...data
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
