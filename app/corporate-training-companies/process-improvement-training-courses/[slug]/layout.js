export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;
  if (!slug) return {};

  const formattedTitle = slug
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
  const canonical = `https://www.tetrahedron.in/corporate-training-companies/process-improvement-training-courses/${slug}`;

  return {
    title: `${formattedTitle} | Tetrahedron`,
    description: "Industry-leading corporate and technical training course by Tetrahedron.",
    alternates: {
      canonical,
    },
    openGraph: {
      title: `${formattedTitle} | Tetrahedron`,
      description: "Industry-leading corporate and technical training course by Tetrahedron.",
      url: canonical,
      siteName: "Tetrahedron Manufacturing Solutions",
      type: "website",
    },
  };
}

export default function SlugLayout({ children }) {
  return children;
}
