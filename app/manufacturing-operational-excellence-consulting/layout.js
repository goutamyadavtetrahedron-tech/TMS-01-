import Script from "next/script";
import { opexFaqs } from "./data";

export const metadata = {
  title: "Manufacturing Operational Excellence Consulting | Tetrahedron",
  description:
    "Transform your manufacturing operations with Tetrahedron's Operational Excellence consulting—deploying Lean, TPM, TQM, Six Sigma, and VSM to cut costs, raise OEE, and sustain profitability.",
  keywords: [
    "Manufacturing Operational Excellence Consulting",
    "Operational Excellence Consultants India",
    "Lean Manufacturing Consulting",
    "TPM Consulting Services",
    "TQM Consulting",
    "World Class Manufacturing WCM",
    "Manufacturing Cost Reduction",
    "OEE Improvement Consulting",
    "Tetrahedron Manufacturing Solutions",
  ],
  alternates: {
    canonical:
      "https://www.tetrahedron.in/manufacturing-operational-excellence-consulting",
  },
  openGraph: {
    title: "Manufacturing Operational Excellence Consulting | Tetrahedron",
    description:
      "Reduce manufacturing cost and boost productivity with structured Lean, TPM, TQM, and shop-floor Operational Excellence consulting across India.",
    url: "https://www.tetrahedron.in/manufacturing-operational-excellence-consulting",
    siteName: "Tetrahedron Manufacturing Solutions",
    images: [
      {
        url: "/images/operational-excellence-solutions.png",
        width: 1200,
        height: 630,
        alt: "Tetrahedron Manufacturing Operational Excellence Consulting",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Manufacturing Operational Excellence Consulting | Tetrahedron",
    description:
      "Transform your manufacturing plant with structured Lean, TPM, TQM, and Operational Excellence consulting.",
    images: ["/images/operational-excellence-solutions.png"],
  },
};

export default function OperationalExcellenceLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id":
          "https://www.tetrahedron.in/manufacturing-operational-excellence-consulting/#service",
        name: "Manufacturing Operational Excellence Consulting",
        provider: {
          "@type": "Organization",
          name: "Tetrahedron Manufacturing Solutions",
          url: "https://www.tetrahedron.in",
          logo: "https://www.tetrahedron.in/assets/images/Tetrahedron%20Logo.png",
        },
        description:
          "End-to-end Manufacturing Operational Excellence consulting integrating Lean Manufacturing, Total Productive Maintenance (TPM), Total Quality Management (TQM), Six Sigma DMAIC, Value Stream Mapping, and Daily Work Management.",
        areaServed: "India & Global",
        serviceType: "Manufacturing Management & Operational Excellence Consulting",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.tetrahedron.in",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Operational Excellence Consulting",
            item: "https://www.tetrahedron.in/manufacturing-operational-excellence-consulting",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: opexFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <Script
        id="opex-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
