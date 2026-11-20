import "@/node_modules/react-modal-video/css/modal-video.css";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/free-mode";
import "./global.css";
import { Poppins, Outfit } from "next/font/google";
import Script from "next/script";
import ReduxProvider from "./providers/ReduxProvider";
import FloatingButton from "@/components/layout/floating-button";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["700", "800", "900"],
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#001b3d",
};

export const metadata = {
  metadataBase: new URL("https://www.tetrahedron.in"),
  title: {
    default: "Tetrahedron | Manufacturing Consulting Firm In India",
    template: "%s | Tetrahedron",
  },
  description: "Leading manufacturing consulting firm in India delivering operational excellence, lean consulting, DOJO training, and smart factory automation.",
  openGraph: {
    siteName: "Tetrahedron Manufacturing Solutions",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/assets/images/home_client.jpeg",
        width: 1200,
        height: 630,
        alt: "Tetrahedron Manufacturing Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/assets/images/home_client.jpeg"],
  },
};

export default function RootLayout({ children }) {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": ["Organization", "ProfessionalService"],
      "name": "Tetrahedron Manufacturing Solutions",
      "alternateName": "Tetrahedron",
      "url": "https://www.tetrahedron.in",
      "logo": "https://www.tetrahedron.in/assets/images/Tetrahedron%20Logo.png",
      "image": "https://www.tetrahedron.in/assets/images/home_client.jpeg",
      "description": "Leading manufacturing consulting firm in India delivering operational excellence, lean consulting, DOJO training, and smart factory automation.",
      "telephone": "+91-8984189814",
      "email": "marketing@tetrahedron.in",
      "priceRange": "$$$",
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          "opens": "09:00",
          "closes": "18:00"
        }
      ],
      "address": [
        {
          "@type": "PostalAddress",
          "streetAddress": "204, Block A, Ecotech III",
          "addressLocality": "Greater Noida",
          "addressRegion": "Uttar Pradesh",
          "postalCode": "201306",
          "addressCountry": "IN"
        },
        {
          "@type": "PostalAddress",
          "streetAddress": "Unit 630, DLF Cybercity, Infocity Park, Patia",
          "addressLocality": "Bhubaneswar",
          "addressRegion": "Odisha",
          "postalCode": "751024",
          "addressCountry": "IN"
        }
      ],
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "telephone": "+91-8984189814",
          "contactType": "Sales and Consulting",
          "areaServed": "IN",
          "availableLanguage": ["English", "Hindi"]
        },
        {
          "@type": "ContactPoint",
          "telephone": "+91-7503949144",
          "contactType": "Customer Support",
          "areaServed": "IN",
          "availableLanguage": ["English", "Hindi"]
        }
      ],
      "sameAs": [
        "https://www.linkedin.com/company/tetrahedronmanufacturingservicesprivatelimited/",
        "https://x.com/tetrahedrontms"
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "Tetrahedron Manufacturing Solutions",
      "url": "https://www.tetrahedron.in",
      "potentialAction": {
        "@type": "SearchAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": "https://www.tetrahedron.in/blog?search={search_term_string}"
        },
        "query-input": "required name=search_term_string"
      }
    }
  ];

  return (
    <html lang="en" className={`${poppins.variable} ${outfit.variable}`}>
      <head>
        {/* Core Vendor & Template Stylesheets - Loaded in <head> to completely eliminate FOUC */}
        <link rel="preload" href="/assets/vendors/bootstrap/css/bootstrap.min.css" as="style" />
        <link rel="stylesheet" href="/assets/vendors/bootstrap/css/bootstrap.min.css" />
        <link rel="preload" href="/assets/vendors/fontawesome/css/all.min.css" as="style" />
        <link rel="stylesheet" href="/assets/vendors/fontawesome/css/all.min.css" />
        <link rel="preload" href="/assets/vendors/elitecons-icons/style.css" as="style" />
        <link rel="stylesheet" href="/assets/vendors/elitecons-icons/style.css" />
        <link rel="stylesheet" href="/assets/vendors/animate/animate.min.css" />
        <link rel="stylesheet" href="/assets/vendors/animate/custom-animate.css" />
        <link rel="preload" href="/assets/css/elitecons.css" as="style" />
        <link rel="stylesheet" href="/assets/css/elitecons.css" />
        <link rel="stylesheet" href="/assets/css/elitecons-responsive.css" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Script id="gtm-script" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-W3SNH6S');
          `}
        </Script>
      </head>
      <body
        className={poppins.className}
        style={{
          fontFamily: "var(--font-poppins, 'Poppins', sans-serif)",
          lineHeight: "1.6",
        }}
      >
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-W3SNH6S"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        <ReduxProvider>
          {children}
          <FloatingButton />
        </ReduxProvider>
      </body>
    </html>
  );
}
