import { consultingPages, skillTrainingData } from "@/lib/servicesData";
import { blogPages } from "@/lib/blogData";

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;

  if (!slug) {
    return {};
  }

  // 1. Check consultingPages
  const consultingData = consultingPages?.[slug];
  if (consultingData) {
    const title =
      consultingData.metaTitle ||
      (consultingData.title ? `${consultingData.title} | Tetrahedron` : "Tetrahedron");
    const description =
      consultingData.metaDescription ||
      consultingData.bannerDescription ||
      (typeof consultingData.introText === "string" ? consultingData.introText.slice(0, 160) : "") ||
      "Manufacturing Consulting Firm In India";
    const canonical = `https://www.tetrahedron.in/${slug}`;

    return {
      title,
      description,
      alternates: {
        canonical,
      },
      openGraph: {
        title,
        description,
        url: canonical,
        siteName: "Tetrahedron",
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
      },
    };
  }

  // 2. Check skillTrainingData
  const skillData = skillTrainingData?.[slug];
  if (skillData) {
    const title =
      skillData.metaTitle ||
      (skillData.title ? `${skillData.title} | Tetrahedron` : "Tetrahedron");
    const description =
      skillData.metaDescription ||
      skillData.bannerDescription ||
      (typeof skillData.introText === "string" ? skillData.introText.slice(0, 160) : "") ||
      "Manufacturing Consulting Firm In India";
    const canonical = `https://www.tetrahedron.in/${slug}`;

    return {
      title,
      description,
      alternates: {
        canonical,
      },
      openGraph: {
        title,
        description,
        url: canonical,
        siteName: "Tetrahedron",
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
      },
    };
  }

  // 3. Check static blogPages
  const blog = blogPages?.[slug];
  if (blog) {
    const title =
      blog.metaTitle || (blog.title ? `${blog.title} | Tetrahedron` : "Tetrahedron Blog");
    
    // Extract first meaningful text from the blog sections
    let autoExcerpt = "";
    if (blog.sections && Array.isArray(blog.sections)) {
      for (const section of blog.sections) {
        if (Array.isArray(section.content) && section.content[0]) {
          const raw = String(section.content[0]).replace(/<[^>]+>/g, "").trim();
          if (raw.length > 20) {
            autoExcerpt = raw.length > 155 ? raw.slice(0, 155).trim() + "..." : raw;
            break;
          }
        }
      }
    }

    const description =
      blog.metaDescription ||
      blog.excerpt ||
      blog.summary ||
      autoExcerpt ||
      "Expert manufacturing insights, industry best practices, and operational excellence by Tetrahedron.";
    const canonical = `https://www.tetrahedron.in/${slug}`;
    const blogImages = blog.image ? [blog.image] : ["/assets/images/home_client.jpeg"];

    return {
      title,
      description,
      alternates: {
        canonical,
      },
      openGraph: {
        title,
        description,
        url: canonical,
        siteName: "Tetrahedron",
        type: "article",
        images: blogImages,
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: blogImages,
      },
    };
  }

  const formattedTitle = slug
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
  const fallbackCanonical = `https://www.tetrahedron.in/${slug}`;

  return {
    title: `${formattedTitle} | Tetrahedron`,
    description: "Manufacturing Consulting Firm In India",
    alternates: {
      canonical: fallbackCanonical,
    },
    openGraph: {
      title: `${formattedTitle} | Tetrahedron`,
      description: "Manufacturing Consulting Firm In India",
      url: fallbackCanonical,
      siteName: "Tetrahedron",
      type: "website",
    },
  };
}

export default async function SlugLayout({ children, params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;
  const blog = slug ? blogPages?.[slug] : null;

  let jsonLd = null;
  if (blog) {
    jsonLd = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": blog.title,
      "image": blog.image ? (blog.image.startsWith("http") ? blog.image : `https://www.tetrahedron.in${blog.image}`) : undefined,
      "publisher": {
        "@type": "Organization",
        "name": "Tetrahedron Manufacturing Solutions",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.tetrahedron.in/assets/images/Tetrahedron%20Logo.png"
        }
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": `https://www.tetrahedron.in/${slug}`
      }
    };
  }

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      {children}
    </>
  );
}
