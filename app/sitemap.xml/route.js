import fs from 'fs';
import path from 'path';
import { blogPosts, blogPages } from '../../lib/blogData';
import { consultingPages } from '../../lib/servicesData';
import connectDB from '@/lib/mongodb';
import Blog from '@/models/Blog';

export const revalidate = 86400; // Cache on Vercel Edge for 24 hours

export async function GET(request) {
  const currentDate = new Date().toISOString().split('T')[0];

  // --- 1. All Static Blog Slugs ---
  const blogSlugsFromPosts = (blogPosts || []).map(post => post.link).filter(Boolean);
  const blogSlugsFromPages = Object.keys(blogPages || {});
  const staticBlogSlugs = Array.from(new Set([...blogSlugsFromPosts, ...blogSlugsFromPages]));

  // --- 2. Dynamic Blogs from Database ---
  let dynamicBlogEntries = [];
  try {
    await connectDB();
    const dbBlogs = await Blog.find({ status: 'published' }).select('slug updatedAt').lean();
    dynamicBlogEntries = dbBlogs.map(b => ({
      slug: b.slug,
      lastmod: b.updatedAt ? new Date(b.updatedAt).toISOString().split('T')[0] : currentDate
    })).filter(b => Boolean(b.slug));
  } catch (err) {
    // Graceful fallback if database is not reachable at build/runtime
    dynamicBlogEntries = [];
  }

  // --- 3. Consulting Slugs ---
  const consultingSlugs = Object.keys(consultingPages || {});

  // --- 4. Menu Routes from Menu.js ---
  const menuFilePath = path.join(process.cwd(), 'components/layout/Menu.js');
  let menuFileContent = '';
  try {
    menuFileContent = fs.readFileSync(menuFilePath, 'utf8');
  } catch (e) {
    menuFileContent = '';
  }

  const menuHrefRegex = /<Link\s+href=["']([^"']+)["']/g;
  const menuRoutes = [];
  let match;
  while ((match = menuHrefRegex.exec(menuFileContent)) !== null) {
    const rawRoute = match[1];
    // Filter out fragment URLs (#), query strings (?), and empty values
    if (rawRoute && !rawRoute.includes('#') && !rawRoute.includes('?')) {
      menuRoutes.push(rawRoute);
    }
  }

  // --- 5. Verified Top-Level Routes (Removed 404 /consulting) ---
  const folderRoutes = [
    "about-us",
    "our-clients",
    "corporate-training-companies",
    "automated-guided-vehicle-manufacturers",
    "privacy-policy",
    "testimonials",
    "our-team",
    "services",
    "projects",
    "project-details",
    "pricing",
    "gallery",
    "faq",
    "contact-us",
    "manufacturing-operational-excellence-consulting",
    "case-studies",
    "career",
    "blog",
    "blog-details",
    "terms-of-service"
  ];

  // --- 6. Build Clean URL List ---
  let urls = [
    // Homepage
    { loc: "https://www.tetrahedron.in/", priority: 1.0, lastmod: currentDate },

    // Core folder routes
    ...folderRoutes.map(route => ({
      loc: `https://www.tetrahedron.in/${route.replace(/^\//, '').replace(/\/$/, '')}`,
      priority: 0.8,
      lastmod: currentDate
    })),

    // Menu routes
    ...menuRoutes.map(route => {
      if (/^https?:\/\//.test(route)) {
        // Only include if it belongs to tetrahedron.in
        if (route.includes('tetrahedron.in')) {
          const clean = route.replace(/^https?:\/\/(www\.)?tetrahedron\.in/, '').replace(/\/$/, '');
          return clean ? { loc: `https://www.tetrahedron.in${clean}`, priority: 0.8, lastmod: currentDate } : null;
        }
        return null;
      }
      let clean = route.startsWith('/') ? route : '/' + route;
      clean = clean.replace(/\/$/, '');
      return clean && clean !== '/'
        ? { loc: `https://www.tetrahedron.in${clean}`, priority: 0.8, lastmod: currentDate }
        : null;
    }).filter(Boolean),

    // All Consulting Pages from servicesData
    ...consultingSlugs.map(slug => ({
      loc: `https://www.tetrahedron.in/${slug.replace(/^\//, '').replace(/\/$/, '')}`,
      priority: 0.8,
      lastmod: currentDate
    })),

    // All Static Blogs
    ...staticBlogSlugs.map(slug => ({
      loc: `https://www.tetrahedron.in/${slug.replace(/^\//, '').replace(/\/$/, '')}`,
      priority: 0.7,
      lastmod: currentDate
    })),

    // All Dynamic Blogs from MongoDB
    ...dynamicBlogEntries.map(entry => ({
      loc: `https://www.tetrahedron.in/${entry.slug.replace(/^\//, '').replace(/\/$/, '')}`,
      priority: 0.7,
      lastmod: entry.lastmod
    }))
  ];

  // --- 7. Deduplicate URLs ---
  const seen = new Set();
  urls = urls.filter(u => {
    if (!u || !u.loc || seen.has(u.loc)) return false;
    seen.add(u.loc);
    return true;
  });

  // --- 8. Build XML with lastmod & priority ---
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${urls
    .map(
      u => `<url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join('\n  ')}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800',
    },
  });
}
