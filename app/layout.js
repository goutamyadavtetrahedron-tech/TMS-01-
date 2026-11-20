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
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Tetrahedron Manufacturing Solutions",
    "url": "https://www.tetrahedron.in",
    "logo": "https://www.tetrahedron.in/assets/images/Tetrahedron%20Logo.png",
    "description": "Leading manufacturing consulting firm in India delivering operational excellence, lean consulting, DOJO training, and smart factory automation.",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-7503949144",
      "contactType": "Customer Support",
      "areaServed": "IN"
    },
    "sameAs": [
      "https://www.linkedin.com/company/tetrahedronmanufacturingservicesprivatelimited/",
      "https://x.com/tetrahedrontms"
    ]
  };

  return (
    <html lang="en" className={`${poppins.variable} ${outfit.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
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
