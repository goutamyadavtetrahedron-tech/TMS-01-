export const metadata = {
  title: "Frequently Asked Questions (FAQ) | Tetrahedron",
  description: "Find answers to common questions about Tetrahedron's consulting services, DOJO setups, and operational transformation.",
  alternates: {
    canonical: "https://www.tetrahedron.in/faq",
  },
  openGraph: {
    title: "Frequently Asked Questions (FAQ) | Tetrahedron",
    description: "Find answers to common questions about Tetrahedron's consulting services, DOJO setups, and operational transformation.",
    url: "https://www.tetrahedron.in/faq",
    siteName: "Tetrahedron Manufacturing Solutions",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Frequently Asked Questions (FAQ) | Tetrahedron",
    description: "Find answers to common questions about Tetrahedron's consulting services, DOJO setups, and operational transformation.",
  },
};

export default function Layout({ children }) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What consulting services does Tetrahedron provide?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Tetrahedron provides end-to-end manufacturing consulting services including Total Productive Maintenance (TPM), Lean Manufacturing, Six Sigma, Plant Layout Optimization, World Class Manufacturing (WCM), and Industry 4.0 automation."
        }
      },
      {
        "@type": "Question",
        "name": "What is DOJO 2.0 and how does it help manufacturers?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "DOJO 2.0 is an experiential training academy featuring AR/VR industrial simulations, 5-sense sensory training rigs, and digital skill matrices that cut shop-floor operator onboarding time by up to 80% while establishing zero-defect habits."
        }
      },
      {
        "@type": "Question",
        "name": "What automated material handling solutions do you offer?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Tetrahedron manufactures heavy-duty Automated Guided Vehicles (AGVs), Autonomous Mobile Robots (AMRs), and Rail Guided Vehicles (RGVs) capable of payloads up to 50 tons for turnkey smart factory logistics."
        }
      },
      {
        "@type": "Question",
        "name": "Which industry sectors does Tetrahedron work with?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We actively partner with enterprise manufacturers across Automotive, Heavy Engineering, Steel & Metallurgy, Pharmaceuticals, FMCG, Electronics, and Defense sectors across India."
        }
      },
      {
        "@type": "Question",
        "name": "What measurable ROI can manufacturing plants expect?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Through structured lean diagnostics, waste elimination, energy cost reduction, and zero-defect orientation, our client plants consistently realize 10% to 20% operational cost reductions and significant productivity gains."
        }
      },
      {
        "@type": "Question",
        "name": "How do we begin a consulting engagement with Tetrahedron?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You can begin with an initial diagnostic plant audit by our expert consultants, followed by a customized roadmap and hands-on shop-floor execution. Contact us directly via our website form or call +91-7503949144."
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {children}
    </>
  );
}
