import HomeClient from "@/components/home/HomeClient";

export const metadata = {
  title: "Tetrahedron | Manufacturing Consulting Firm In India",
  description:
    "Leading manufacturing consulting firm in India delivering operational excellence, lean consulting, DOJO training, and smart factory automation.",
  alternates: {
    canonical: "https://www.tetrahedron.in/",
  },
  openGraph: {
    title: "Tetrahedron | Manufacturing Consulting Firm In India",
    description:
      "Leading manufacturing consulting firm in India delivering operational excellence, lean consulting, DOJO training, and smart factory automation.",
    url: "https://www.tetrahedron.in/",
    siteName: "Tetrahedron Manufacturing Solutions",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tetrahedron | Manufacturing Consulting Firm In India",
    description:
      "Leading manufacturing consulting firm in India delivering operational excellence, lean consulting, DOJO training, and smart factory automation.",
  },
};

export default function Home() {
  return <HomeClient />;
}
