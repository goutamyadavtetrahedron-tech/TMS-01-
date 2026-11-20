export const metadata = {
  title: "About Us | Tetrahedron Manufacturing Solutions",
  description: "Learn about Tetrahedron Manufacturing Solutions, our journey, mission, and leadership in driving manufacturing excellence across India.",
  alternates: {
    canonical: "https://www.tetrahedron.in/about-us",
  },
  openGraph: {
    title: "About Us | Tetrahedron Manufacturing Solutions",
    description: "Learn about Tetrahedron Manufacturing Solutions, our journey, mission, and leadership in driving manufacturing excellence across India.",
    url: "https://www.tetrahedron.in/about-us",
    siteName: "Tetrahedron Manufacturing Solutions",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Tetrahedron Manufacturing Solutions",
    description: "Learn about Tetrahedron Manufacturing Solutions, our journey, mission, and leadership in driving manufacturing excellence across India.",
  },
};

export default function Layout({ children }) {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "About Tetrahedron Manufacturing Solutions",
    "url": "https://www.tetrahedron.in/about-us",
    "description": "Learn about Tetrahedron Manufacturing Solutions, our journey, mission, and leadership in driving manufacturing excellence across India.",
    "mainEntity": {
      "@type": "Organization",
      "name": "Tetrahedron Manufacturing Solutions",
      "url": "https://www.tetrahedron.in",
      "foundingDate": "2014",
      "founders": [
        {
          "@type": "Person",
          "name": "Tetrahedron Leadership"
        }
      ],
      "knowsAbout": [
        "Lean Manufacturing",
        "Total Productive Maintenance (TPM)",
        "Six Sigma",
        "Smart Factory Automation",
        "Automated Guided Vehicles (AGV)",
        "DOJO Training Centers"
      ]
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      {children}
    </>
  );
}
