export const metadata = {
  title: "Admin Dashboard | Tetrahedron",
  description: "Internal administrative dashboard for Tetrahedron content management.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function AdminLayout({ children }) {
  return children;
}
