export const metadata = {
  title: "Case Studies & Success Stories | Tetrahedron",
  description: "Explore real-world case studies demonstrating how Tetrahedron delivered tangible ROI and operational excellence for manufacturers.",
  alternates: {
    canonical: "https://www.tetrahedron.in/case-studies",
  },
  openGraph: {
    title: "Case Studies & Success Stories | Tetrahedron",
    description: "Explore real-world case studies demonstrating how Tetrahedron delivered tangible ROI and operational excellence for manufacturers.",
    url: "https://www.tetrahedron.in/case-studies",
    siteName: "Tetrahedron Manufacturing Solutions",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Case Studies & Success Stories | Tetrahedron",
    description: "Explore real-world case studies demonstrating how Tetrahedron delivered tangible ROI and operational excellence for manufacturers.",
  },
};

export default function Layout({ children }) {
  const caseStudiesSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Tetrahedron Manufacturing Case Studies & Success Stories",
    "url": "https://www.tetrahedron.in/case-studies",
    "description": "Explore real-world case studies demonstrating how Tetrahedron delivered tangible ROI and operational excellence for manufacturers.",
    "mainEntity": {
      "@type": "ItemList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Plant Layout Optimization at Merino Laminates (33% Distance Reduction)"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Manufacturing Excellence at Romsons Medical (22% Productivity Boost)"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Lean Manufacturing & TPM at Apollo Pipes (59% Waste Reduction)"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Automated Guided Vehicle Deployment at Hindalco Operations"
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Industrial Energy Cost Reduction at IPCL (40% Energy Bill Optimization)"
        }
      ]
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudiesSchema) }}
      />
      {children}
    </>
  );
}
