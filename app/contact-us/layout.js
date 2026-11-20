export const metadata = {
  title: "Contact Us | Tetrahedron Manufacturing Services",
  description: "Get in touch with Tetrahedron for manufacturing consulting, operational excellence, smart factory, and corporate training solutions.",
  alternates: {
    canonical: "https://www.tetrahedron.in/contact-us",
  },
  openGraph: {
    title: "Contact Us | Tetrahedron Manufacturing Services",
    description: "Get in touch with Tetrahedron for manufacturing consulting, operational excellence, smart factory, and corporate training solutions.",
    url: "https://www.tetrahedron.in/contact-us",
    siteName: "Tetrahedron Manufacturing Solutions",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Tetrahedron Manufacturing Services",
    description: "Get in touch with Tetrahedron for manufacturing consulting, operational excellence, smart factory, and corporate training solutions.",
  },
};

export default function Layout({ children }) {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact Tetrahedron Manufacturing Solutions",
    "url": "https://www.tetrahedron.in/contact-us",
    "description": "Get in touch with Tetrahedron for manufacturing consulting, operational excellence, smart factory, and corporate training solutions.",
    "mainEntity": {
      "@type": "ProfessionalService",
      "name": "Tetrahedron Manufacturing Solutions",
      "telephone": "+91-8984189814",
      "email": "marketing@tetrahedron.in",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "204, Block A, Ecotech III",
        "addressLocality": "Greater Noida",
        "addressRegion": "Uttar Pradesh",
        "postalCode": "201306",
        "addressCountry": "IN"
      }
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      {children}
    </>
  );
}
