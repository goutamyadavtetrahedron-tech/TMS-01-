"use client";

import { consultingPages, skillTrainingData } from "@/lib/servicesData"; // Add skillTrainingData
import { blogPages, recentBlogs } from "@/lib/blogData";
import { notFound } from "next/navigation";
import ModernLayout from "@/components/layout/ModernLayout";
import BlogDetails from "@/components/BlogDetails";
import { useState, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchBlogBySlug,
  fetchBlogs,
  selectCurrentBlog,
  selectBlogs,
  selectBlogsLoading,
  selectBlogsError,
} from "@/lib/store/blogSlice";
import * as Icons from "lucide-react";
import ContactFormModal from "@/components/ContactFormModal";
import ContactForm from "@/components/ContactForm";
import { renderRichText } from "@/lib/richTextRenderer";

// Internal CSS styles (keep the styles object as it is)
const styles = {
  banner: {
    position: "relative",
    minHeight: "100vh", // Use minHeight for flexibility
    height: "auto", // Allow height to adjust
    overflow: "hidden",
    // backgroundColor: "#002244", // Dark blue fallback
    display: "flex", // Use flex for centering
    alignItems: "center", // Center vertically
    justifyContent: "center", // Center horizontally
    padding: "60px 20px", // Add padding for smaller screens / less content
    marginBottom: "50px",
  },
  bannerImage: {
    position: "absolute", // Position absolutely to be behind content
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    opacity: "0.9", // Slightly adjust opacity maybe
    zIndex: 1, // Behind content
  },
  bannerContent: {
    position: "relative", // Relative to allow z-index stacking
    zIndex: 2, // Above image
    textAlign: "center",
    color: "white",
    width: "90%", // Adjust width
    maxWidth: "1100px", // Increase max width
    padding: "20px", // Consistent padding
    backgroundColor: "rgba(5, 6, 6, 0.28)", // Optional: slight dark background for readability
    borderRadius: "8px", // Optional: rounded corners for content box
  },
  sectionTitle: {
    fontWeight: "700",
    marginBottom: "2.5rem",
    position: "relative",
    display: "inline-block",
    paddingBottom: "10px",
    color: "#002244", // Dark blue title color for sections
  },
  sectionTitleAfter: {
    content: "''",
    position: "absolute",
    bottom: "0",
    left: "50%",
    transform: "translateX(-50%)",
    width: "80px",
    height: "3px",
    backgroundColor: "#ff5722", // Accent color
  },
  featureCard: {
    transition: "all 0.3s ease",
    backgroundColor: "#f8f9fa",
    borderRadius: "8px",
    height: "100%",
    padding: "1.5rem",
    border: "1px solid #e9ecef",
    display: "flex", // Use flex for alignment within card
    flexDirection: "column", // Stack content vertically
  },
  featureCardHover: {
    transform: "translateY(-5px)",
    boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
  },
  featureCardContent: {
    // New style for text content alignment
    paddingLeft: "40px", // Indent text relative to icon
    textAlign: "left",
  },
  pillarsTab: {
    backgroundColor: "#f8f9fa",
    border: "1px solid #dee2e6",
    borderRadius: "0.25rem",
    padding: "1rem",
    height: "100%",
    textAlign: "left",
    fontWeight: "500",
    borderBottom: "none", // Remove individual bottom borders initially
    borderBottomRightRadius: 0, // Ensure square corners for stacking
    borderBottomLeftRadius: 0,
  },
  pillarsTabActive: {
    backgroundColor: "#002244",
    color: "white",
    borderColor: "#002244",
    borderBottomRightRadius: 0, // Ensure square corners for stacking
    borderBottomLeftRadius: 0,
  },
  pillarsTabContainer: {
    // Style for the container holding the tabs
    borderBottom: "1px solid #dee2e6", // Add a bottom border to the whole container
  },
  pillarsContent: {
    backgroundColor: "#ffffff",
    border: "1px solid #dee2e6",
    borderTop: "none", // Remove top border as it connects to tabs
    borderRadius: "0 0 0.25rem 0.25rem", // Round bottom corners only
    padding: "1.5rem",
    height: "100%",
    boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
  },
  ctaButton: {
    backgroundColor: "#ff5722",
    border: "none",
    padding: "0.75rem 2rem",
    borderRadius: "50px",
    fontWeight: "600",
    transition: "all 0.3s ease",
    color: "white",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
    display: "inline-block", // Ensure it behaves like a button
    textDecoration: "none", // Remove underline if used as link
  },
  ctaButtonHover: {
    backgroundColor: "#e64a19",
    transform: "translateY(-2px)",
    boxShadow: "0 5px 15px rgba(230, 74, 25, 0.4)",
  },
  industryImageContainer: {
    overflow: "hidden",
    borderRadius: "8px",
    position: "relative", // For potential caption overlay later
    backgroundColor: "#eee", // Placeholder bg
    boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
    transition: "all 0.3s ease",
    height: "auto", // Ensure container respects full height
  },
  industryImage: {
    width: "100%",
    height: "auto", // Make image display fully without cropping
    borderRadius: "8px",
    transition: "all 0.3s ease",
    display: "block",
  },
  industryImageHover: {
    // Apply hover to container for shadow
    transform: "scale(1.03)",
    boxShadow: "0 10px 20px rgba(0,0,0,0.15)",
  },
  certificationSection: {
    backgroundColor: "#eef4f8", // Light blue background
    padding: "3rem 1rem",
    borderRadius: "8px",
    marginBottom: "3rem",
  },
  caseStudySection: {
    backgroundColor: "#fff",
    padding: "3rem 1rem",
    borderRadius: "8px",
    marginBottom: "3rem",
    border: "1px solid #e9ecef",
    boxShadow: "0 6px 12px rgba(0,0,0,0.05)",
  },
  stepItem: {
    display: "flex",
    alignItems: "flex-start",
    marginBottom: "1.5rem", // Increased spacing
    fontSize: "1.05rem", // Slightly larger font
  },
  stepNumber: {
    backgroundColor: "#002244",
    color: "white",
    minWidth: "35px", // Slightly larger circle
    height: "35px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginRight: "1rem",
    flexShrink: "0",
    fontWeight: "bold",
    fontSize: "1rem",
  },
  simpleContent: {
    padding: "50px", // Increased padding
    backgroundColor: "#f8f9fa",
    borderRadius: "12px", // More rounded
    marginBottom: "40px",
    border: "1px solid #e0e0e0", // Lighter border
    boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
  },
  faqContainer: { maxWidth: "800px", margin: "auto", padding: "0 15px" },
  faqItem: {
    borderBottom: "1px solid #eee",
    marginBottom: "15px",
    paddingBottom: "15px",
  },
  faqQuestion: {
    fontWeight: "600",
    cursor: "pointer",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    color: "#333",
  },
  faqAnswer: {
    marginTop: "12px",
    color: "#555",
    paddingLeft: "25px",
    lineHeight: "1.6",
  },
  faqToggle: { fontSize: "1.2em", marginRight: "10px", color: "#002244" },
  comparisonTable: {
    width: "100%",
    borderCollapse: "separate", // Use separate for border-radius potentially
    borderSpacing: 0, // Remove spacing
    marginBottom: "1.5rem",
    fontSize: "0.9rem",
    borderRadius: "8px", // Rounded corners for table
    overflow: "hidden", // Clip content to rounded corners
    border: "1px solid #dee2e6",
  },
  comparisonTableThTd: {
    borderBottom: "1px solid #dee2e6", // Horizontal lines only
    padding: "0.85rem 1rem", // Adjust padding
    textAlign: "left",
    verticalAlign: "top",
  },
  comparisonTableTh: {
    backgroundColor: "#e9ecef",
    fontWeight: "600",
    color: "#333", // Darker header text
    borderBottomWidth: "2px", // Thicker bottom border for header
  },
  comparisonTableTrOdd: {
    backgroundColor: "#f8f9fa",
  },
  comparisonTableTrLastTd: {
    // Remove bottom border for last row cells
    borderBottom: "none",
  },
  comparisonTableTdFirst: {
    // Add left border for first cell (optional)
    borderLeft: "none", // Or '1px solid #dee2e6' if needed
  },
  comparisonTableTdLast: {
    // Add right border for last cell (optional)
    borderRight: "none", // Or '1px solid #dee2e6' if needed
  },
  infoCard: {
    backgroundColor: "#fff",
    padding: "1.5rem",
    borderRadius: "8px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    border: "1px solid #e9ecef",
    height: "100%",
    textAlign: "center",
    transition: "all 0.3s ease",
    display: "flex",
    flexDirection: "column",
    alignItems: "center", // Center items horizontally
  },
  infoCardHover: {
    transform: "translateY(-5px)",
    boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
  },
  infoCardImage: {
    maxWidth: "100%",
    height: "150px",
    width: "auto", // Let width adjust based on height
    objectFit: "contain", // Use contain or cover based on image type
    borderRadius: "4px",
    marginBottom: "1rem",
  },
  infoCardTitle: {
    fontWeight: "600",
    marginBottom: "0.5rem",
    fontSize: "1.1rem",
    color: "#002244",
    flexGrow: 1, // Allow title to take space if text is short
  },
  infoCardText: {
    fontSize: "0.95rem",
    color: "#555",
    lineHeight: 1.5,
  },
  iconWrapper: {
    // Wrapper for icons in cards/features
    backgroundColor: "rgba(0, 34, 68, 0.08)",
    borderRadius: "14px",
    width: "48px",
    height: "48px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "1rem",
    color: "#002244",
  },
  // Styles for dynamically generated sections
  dynamicSection: {
    marginBottom: "4rem", // Consistent spacing between sections
    padding: "2.5rem 0", // Add vertical padding
  },
  dynamicSectionBgLight: {
    backgroundColor: "#f8f9fa",
    borderRadius: "8px",
    padding: "3rem 1.5rem", // Adjust padding for background sections
    boxShadow: "0 2px 4px rgba(0,0,0,0.03)",
  },
  dynamicSectionBgAccent: {
    // Example for a different background
    backgroundColor: "#eef4f8", // Light blue
    borderRadius: "8px",
    padding: "3rem 1.5rem",
  },
  listGroupIcon: {
    // Style for icons in lists (e.g., case study challenges/results)
    marginRight: "0.75rem",
    marginTop: "0.2rem", // Align icon better with text line
    flexShrink: 0,
  },
  // Add styles for specific dynamic sections if needed
  toolsList: {
    listStyle: "none",
    paddingLeft: 0,
    textAlign: "center",
    maxWidth: "960px",
    margin: "1.5rem auto",
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "0.85rem",
  },
  toolItem: {
    backgroundColor: "#fff",
    border: "1px solid rgba(226, 232, 240, 0.9)",
    padding: "0.75rem 1.4rem",
    borderRadius: "9999px",
    display: "inline-flex",
    alignItems: "center",
    gap: "0.6rem",
    fontWeight: 500,
    color: "#1e293b",
    boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
    transition: "all 0.2s ease",
  },
  comparisonPointsTable: {
    // For Dojo 1 vs 2 table
    width: "100%",
    borderCollapse: "collapse",
    marginBottom: "1.5rem",
    fontSize: "0.9rem",
  },
  comparisonPointsTh: {
    border: "1px solid #dee2e6",
    padding: "0.75rem",
    textAlign: "left",
    backgroundColor: "#e9ecef",
    fontWeight: "600",
    width: "25%", // Approx width for Feature column
  },
  comparisonPointsTd: {
    border: "1px solid #dee2e6",
    padding: "0.75rem",
    textAlign: "left",
    verticalAlign: "top",
    width: "37.5%", // Approx width for Dojo columns
  },
  introSectionFlexContainer: {
    // New style for the flex container
    display: "flex",
    flexDirection: "row", // Default to row for larger screens
    gap: "30px", // Space between columns
    alignItems: "center", // Align items to the top
    marginBottom: "4rem",
    flexWrap: "wrap", // Allow wrapping on smaller screens
  },
  introSectionContent: {
    flex: "2", // Takes more space
    minWidth: "300px", // Minimum width before wrapping
    maxWidth: "70%", // Max width for content
    width: "100%",
  },
  contactFormSide: {
    flex: "1", // Takes less space
    minWidth: "280px", // Minimum width for form
    paddingTop: "0", // Adjust top padding to align with intro text
    width: "100%",
  },
  // Media queries for responsiveness
  "@media (max-width: 768px)": {
    introSectionFlexContainer: {
      flexDirection: "column", // Stack vertically on small screens
      alignItems: "center",
      gap: "20px",
    },
    introSectionContent: {
      maxWidth: "100%",
      width: "100%",
    },
    contactFormSide: {
      maxWidth: "100%",
      width: "100%",
      paddingTop: "0", // Less padding when stacked
    },
  },
};

export default function ServiceOrBlogPage({ params }) {
  // console.log("🚀 Component mounted with slug:", params.slug);

  // const dispatch = useDispatch();
  // const currentBlog = useSelector(selectCurrentBlog);
  // const allBlogs = useSelector(selectBlogs);
  // const blogsLoading = useSelector(selectBlogsLoading);
  // const blogsError = useSelector(selectBlogsError);

  // const [blogNotFound, setBlogNotFound] = useState(false);
  // const [debugInfo, setDebugInfo] = useState(null);
  // const [fallbackType, setFallbackType] = useState(null);

  // // Initialize all hooks at the top level - CRITICAL for preventing hook order issues
  // const [activeTab, setActiveTab] = useState(0);
  // const [hoveredFeature, setHoveredFeature] = useState(null);
  // const [hoveredIndustry, setHoveredIndustry] = useState(null);
  // const [hoveredCard, setHoveredCard] = useState(null);
  // const [openFAQs, setOpenFAQs] = useState({});
  // const [modalOpen, setModalOpen] = useState(false);
  // const [modalButtonText, setModalButtonText] = useState("");

  // // Determine data source consistently
  // const data = useMemo(() => {
  //   // If blogNotFound and fallbackType is set, use the correct fallback
  //   if (blogNotFound) {
  //     if (fallbackType === "consultingPages" && consultingPages[params.slug]) {
  //       return consultingPages[params.slug];
  //     }
  //     if (fallbackType === "skillTrainingData" && skillTrainingData[params.slug]) {
  //       return skillTrainingData[params.slug];
  //     }
  //   }
  //   // Default: try consultingPages, then skillTrainingData
  //   let d = consultingPages[params.slug];
  //   if (!d) d = skillTrainingData[params.slug];
  //   return d;
  // }, [params.slug, blogNotFound, fallbackType]);

  // // Determine if this is a detailed page
  // const simpleKeys = ['title', 'img', 'bannerTitle', 'bannerSubtitle', 'bannerDescription', 'content'];
  // const dataKeys = data ? Object.keys(data) : [];
  // const isDetailedPage = useMemo(() =>
  //   data && dataKeys.some(key => !simpleKeys.includes(key) && data[key] !== null && data[key] !== undefined && (typeof data[key] !== 'object' || Object.keys(data[key]).length > 0))
  // , [data, dataKeys.join(",")]);

  // useEffect(() => {
  //   console.log("🔄 useEffect triggered for slug:", params.slug);

  //   setFallbackType(null);

  //   const fetchBlogData = async () => {
  //     console.log("📡 Dispatching fetchBlogBySlug for:", params.slug);
  //     console.log("📡 API endpoint will be:", `/api/blogs/slug/${params.slug}`);

  //     try {
  //       setBlogNotFound(false);
  //       setDebugInfo(null);

  //       // Test the API endpoint directly first
  //       const directFetch = await fetch(`/api/blogs/slug/${params.slug}`);
  //       console.log("🔍 Direct fetch response status:", directFetch.status);
  //       console.log("🔍 Direct fetch response ok:", directFetch.ok);

  //       if (!directFetch.ok) {
  //         const errorText = await directFetch.text();
  //         console.error("❌ Direct fetch error response:", errorText);
  //         setDebugInfo({
  //           type: 'API_ERROR',
  //           status: directFetch.status,
  //           statusText: directFetch.statusText,
  //           errorText
  //         });
  //       } else {
  //         const directResult = await directFetch.json();
  //         console.log("✅ Direct fetch success:", directResult);
  //         setDebugInfo({
  //           type: 'API_SUCCESS',
  //           data: directResult
  //         });
  //       }

  //       // Now try the Redux dispatch
  //       const result = await dispatch(fetchBlogBySlug(params.slug)).unwrap();
  //       console.log("✅ Redux fetchBlogBySlug success:", result);
  //       setBlogNotFound(false);

  //     } catch (error) {
  //       console.error("❌ Error in fetchBlogData:", error);
  //       console.error("❌ Error details:", {
  //         message: error.message,
  //         name: error.name,
  //         stack: error.stack
  //       });
  //       setBlogNotFound(true);
  //       setDebugInfo(prev => ({
  //         ...prev,
  //         reduxError: {
  //           message: error.message,
  //           name: error.name
  //         }
  //       }));

  //       // Fallback logic: set fallbackType for rendering
  //       if (typeof blogPages !== 'undefined' && blogPages[params.slug]) {
  //         setFallbackType("blogPages");
  //       } else if (consultingPages[params.slug]) {
  //         setFallbackType("consultingPages");
  //       } else if (skillTrainingData[params.slug]) {
  //         setFallbackType("skillTrainingData");
  //       } else {
  //         setFallbackType("notFound");
  //       }
  //     }
  //   };

  //   // Fetch recent blogs for sidebar
  //   console.log("📡 Dispatching fetchBlogs for recent blogs");
  //   dispatch(fetchBlogs({ limit: 10, status: 'published' }));

  //   fetchBlogData();
  // }, [dispatch, params.slug]);

  // // Debug: log all relevant state
  // console.log("📊 Redux State Debug:");
  // console.log("  - currentBlog:", currentBlog);
  // console.log("  - allBlogs count:", allBlogs?.length || 0);
  // console.log("  - blogsLoading:", blogsLoading);
  // console.log("  - blogsError:", blogsError);
  // console.log("  - blogNotFound:", blogNotFound);
  // console.log("  - debugInfo:", debugInfo);
  // console.log("  - fallbackType:", fallbackType);

  // const toggleFAQ = (index) => {
  //   setOpenFAQs((prev) => ({
  //     ...prev,
  //     [index]: !prev[index],
  //   }));
  // };

  // console.log("🚀 Component mounted with slug:", params.slug);

  const dispatch = useDispatch();
  const currentBlog = useSelector(selectCurrentBlog);
  const allBlogs = useSelector(selectBlogs);
  const blogsLoading = useSelector(selectBlogsLoading);
  const blogsError = useSelector(selectBlogsError);

  const [blogNotFound, setBlogNotFound] = useState(false);
  const [debugInfo, setDebugInfo] = useState(null);
  const [fallbackType, setFallbackType] = useState(null);
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize all hooks at the top level - CRITICAL for preventing hook order issues
  const [activeTab, setActiveTab] = useState(0);
  const [hoveredFeature, setHoveredFeature] = useState(null);
  const [hoveredIndustry, setHoveredIndustry] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [openFAQs, setOpenFAQs] = useState({});
  const [modalOpen, setModalOpen] = useState(false);
  const [modalButtonText, setModalButtonText] = useState("");

  // Improved fallback logic
  const getFallbackData = (slug) => {
    // console.log("🔍 Checking fallback data for slug:", slug);

    // Check blogPages first
    if (typeof blogPages !== "undefined" && blogPages[slug]) {
      // console.log("✅ Found in blogPages");
      return { data: blogPages[slug], type: "blogPages" };
    }

    // Then consultingPages
    if (consultingPages && consultingPages[slug]) {
      // console.log("✅ Found in consultingPages");
      return { data: consultingPages[slug], type: "consultingPages" };
    }

    // Then skillTrainingData
    if (skillTrainingData && skillTrainingData[slug]) {
      // console.log("✅ Found in skillTrainingData");
      return { data: skillTrainingData[slug], type: "skillTrainingData" };
    }

    // console.log("❌ Not found in any fallback data");
    return { data: null, type: "notFound" };
  };

  // Determine data source consistently
  const data = useMemo(() => {
    // console.log("🔄 Recalculating data with:", {
    //   blogNotFound,
    //   fallbackType,
    //   slug: params.slug,
    // });

    // If we have a current blog from Redux and no error, use it
    if (currentBlog && !blogNotFound && currentBlog.slug === params.slug) {
      // console.log("✅ Using currentBlog from Redux");
      return currentBlog;
    }

    // Otherwise, check fallback data
    const fallback = getFallbackData(params.slug);
    return fallback.data;
  }, [params.slug, currentBlog, blogNotFound, fallbackType]);

  // Determine if this is a detailed page
  const simpleKeys = [
    "title",
    "img",
    "bannerTitle",
    "bannerSubtitle",
    "bannerDescription",
    "content",
  ];
  const dataKeys = data ? Object.keys(data) : [];
  const isDetailedPage = useMemo(() => {
    if (!data) return false;
    return dataKeys.some(
      (key) =>
        !simpleKeys.includes(key) &&
        data[key] !== null &&
        data[key] !== undefined &&
        (typeof data[key] !== "object" ||
          (data[key] && Object.keys(data[key]).length > 0))
    );
  }, [data, dataKeys]);

  // Update document title and meta description on client
  useEffect(() => {
    if (data?.metaTitle) {
      document.title = data.metaTitle;
    } else if (data?.title) {
      document.title = `${data.title} | Tetrahedron`;
    }

    if (data?.metaDescription) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute("content", data.metaDescription);
      } else {
        metaDesc = document.createElement("meta");
        metaDesc.name = "description";
        metaDesc.content = data.metaDescription;
        document.head.appendChild(metaDesc);
      }
    }
  }, [data]);

  // Main useEffect for fetching blog data
  useEffect(() => {
    // console.log("🔄 useEffect triggered for slug:", params.slug);
    // console.log("🔄 Current isInitialized:", isInitialized);

    // Reset states for new slug
    setBlogNotFound(false);
    setDebugInfo(null);
    setFallbackType(null);

    // If this slug is already known as a consulting page or skill training page, do not query blog API
    if ((consultingPages && consultingPages[params.slug]) || (skillTrainingData && skillTrainingData[params.slug])) {
      const fallback = getFallbackData(params.slug);
      setFallbackType(fallback.type);
      setIsInitialized(true);
      return;
    }

    const fetchBlogData = async () => {
      // console.log("📡 Starting fetchBlogData for:", params.slug);

      try {
        // Test the API endpoint directly first
        // console.log("🔍 Testing direct API call...");
        const directFetch = await fetch(`/api/blogs/slug/${params.slug}`);
        // console.log("🔍 Direct fetch response status:", directFetch.status);

        if (!directFetch.ok) {
          const errorText = await directFetch.text();
          // Fall back gracefully without cluttering console with expected 404s
          throw new Error(`API returned ${directFetch.status}: ${errorText}`);
        }

        const directResult = await directFetch.json();
        // console.log("✅ Direct fetch success:", directResult);

        // Now try the Redux dispatch
        // console.log("📡 Dispatching Redux action...");
        const result = await dispatch(fetchBlogBySlug(params.slug)).unwrap();
        // console.log("✅ Redux fetchBlogBySlug success:", result);

        setBlogNotFound(false);
        setDebugInfo({
          type: "SUCCESS",
          data: result,
          timestamp: new Date().toISOString(),
        });
      } catch (error) {
        // Fall back gracefully to static service or blog data
        setBlogNotFound(true);

        // Check fallback data and set appropriate type
        const fallback = getFallbackData(params.slug);
        setFallbackType(fallback.type);

        setDebugInfo({
          type: "ERROR",
          error: {
            message: error.message,
            name: error.name,
          },
          fallbackType: fallback.type,
          timestamp: new Date().toISOString(),
        });

        // If no fallback data found, trigger 404
        if (fallback.type === "notFound") {
          // console.log("❌ No fallback data found, will show 404");
        }
      } finally {
        setIsInitialized(true);
      }
    };

    // Always fetch recent blogs for sidebar
    // console.log("📡 Dispatching fetchBlogs for recent blogs");
    dispatch(fetchBlogs({ limit: 10, status: "published" }));

    // Execute the main fetch
    fetchBlogData();
  }, [dispatch, params.slug]); // Only depend on dispatch and params.slug

  // Separate useEffect for debugging
  useEffect(() => {
    // console.log("📊 Redux State Debug:");
    // console.log("  - currentBlog:", currentBlog);
    // console.log("  - allBlogs count:", allBlogs?.length || 0);
    // console.log("  - blogsLoading:", blogsLoading);
    // console.log("  - blogsError:", blogsError);
    // console.log("  - blogNotFound:", blogNotFound);
    // console.log("  - debugInfo:", debugInfo);
    // console.log("  - fallbackType:", fallbackType);
    // console.log("  - isInitialized:", isInitialized);
    // console.log("  - data:", data ? "Found" : "Not found");
  }, [
    currentBlog,
    allBlogs,
    blogsLoading,
    blogsError,
    blogNotFound,
    debugInfo,
    fallbackType,
    isInitialized,
    data,
  ]);

  const toggleFAQ = (index) => {
    setOpenFAQs((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  // Show loading state while initializing
  if (!isInitialized) {
    return (
      <ModernLayout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p>Loading...</p>
          </div>
        </div>
      </ModernLayout>
    );
  }

  // Show 404 if no data found anywhere
  if (!data && fallbackType === "notFound") {
    // console.log("❌ Triggering 404 - no data found");
    notFound();
    return null;
  }

  // Enhanced getIcon to handle styling within wrapper
  const getIcon = (iconName, size = 28) => {
    const IconComponent = Icons[iconName];
    return IconComponent ? (
      <span style={styles.iconWrapper}>
        <IconComponent size={size} />
      </span>
    ) : null;
  };

  // Centralized Title Rendering
  const renderSectionTitle = (title) => (
    <h2 className="text-center" style={styles.sectionTitle}>
      {title}
      <span style={styles.sectionTitleAfter}></span>
    </h2>
  );

  // Helper to render paragraphs from text with newlines
  const renderParagraphs = (text, style = {}) => {
    if (!text || typeof text !== "string") return null;
    return text.split("\n").map((paragraph, index) => (
      <p key={index} className="mb-3" style={style}>
        {renderRichText(paragraph.trim())}
      </p>
    ));
  };

  // Helper to render a standard CTA button with modal functionality
  const renderCtaButton = (text, href = "#") => (
    <a
      href={href}
      className="btn"
      style={styles.ctaButton}
      onMouseEnter={(e) =>
        Object.assign(
          e.currentTarget.style,
          styles.ctaButton,
          styles.ctaButtonHover
        )
      }
      onMouseLeave={(e) =>
        Object.assign(e.currentTarget.style, styles.ctaButton)
      }
      onClick={(e) => {
        e.preventDefault();
        setModalButtonText(text || "Learn More");
        setModalOpen(true);
      }}
    >
      {text || "Learn More"}
    </a>
  );

  // Helper to check if an array is non-empty
  const isNonEmptyArray = (arr) => Array.isArray(arr) && arr.length > 0;

  // Helper to check if a string is non-empty
  const isNonEmptyString = (str) =>
    typeof str === "string" && str.trim() !== "";

  // Loading state
  if (blogsLoading && !blogNotFound) {
    // console.log("🔄 Rendering loading state");
    return (
      <ModernLayout>
        <div className="min-h-[60vh] flex items-center justify-center px-4 py-16">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-slate-200 border-t-[#001659] mx-auto mb-4" />
            <p className="text-slate-600 font-medium">Loading blog...</p>
          </div>
        </div>
      </ModernLayout>
    );
  }

  // Success: Found blog from Redux
  if (currentBlog && !blogNotFound) {
    const recentBlogsData = allBlogs
      .filter(
        (blog) => blog._id !== currentBlog._id && blog.status === "published"
      )
      .slice(0, 4)
      .map((blog) => ({
        slug: blog.slug || blog._id,
        title: blog.title,
        image: blog.image?.url,
      }));

    // console.log("✅ Rendering BlogDetails with currentBlog");
    return (
      <ModernLayout>
        <BlogDetails blog={currentBlog} recentBlogs={recentBlogsData} />
      </ModernLayout>
    );
  }

  // Fallback to static blog data (if available)
  if (
    blogNotFound &&
    fallbackType === "blogPages" &&
    typeof blogPages !== "undefined" &&
    blogPages[params.slug]
  ) {
    // console.log("📝 Using static fallback for:", params.slug);
    return (
      <ModernLayout>
        <BlogDetails blog={blogPages[params.slug]} recentBlogs={recentBlogs} />
      </ModernLayout>
    );
  }

  // If loading blogs, show loading state
  if (blogsLoading && !blogNotFound) {
    return (
      <ModernLayout>
        <div className="max-w-3xl mx-auto px-4 py-16 text-center">
          <h2 className="text-2xl font-bold text-[#001659] mb-2">Blog Not Found</h2>
          <p className="text-slate-600">
            Sorry, we couldn't find a blog post for{" "}
            <strong className="text-slate-900">{params.slug}</strong>.
          </p>
          {blogsError && (
            <div className="mt-4 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
              {blogsError}
            </div>
          )}
        </div>
      </ModernLayout>
    );
  }

  // If blogNotFound and fallbackType is notFound, show notFound
  if (blogNotFound && fallbackType === "notFound") {
    return notFound();
  }

  // If no data found at all, return not found
  if (!data) return notFound();

  // console.log(data.img, "this is new data");

  return (
    <ModernLayout>
      <ContactFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        buttonText={modalButtonText}
      />
      {/* Banner Section */}
      {data.heroLayout === "split" ? (() => {
        // Check if background is a video
        const bgSource = data.heroBackgroundImage || data.img || data.image;
        const isVideo = bgSource && (bgSource.endsWith(".mp4") || bgSource.endsWith(".webm"));

        return (
          // Split Hero Section with Form (like manufacturing-operational-excellence-consulting)
          <div
            className="flex flex-col lg:flex-row items-stretch min-h-[400px] relative overflow-hidden"
            style={{
              backgroundImage: !isVideo && bgSource ? `url('${bgSource}')` : "none",
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          >
            {/* Video Background (if video) */}
            {isVideo && (
              <video
                autoPlay
                muted
                loop
                playsInline
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  zIndex: 0,
                }}
              >
                <source src={bgSource} type={bgSource.endsWith(".webm") ? "video/webm" : "video/mp4"} />
              </video>
            )}

            {/* Overlay */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                backgroundColor: "rgba(0, 0, 0, 0.55)",
                zIndex: 1,
              }}
            />

            {/* Left Content Section */}
            <div className="flex-1 flex flex-col justify-center relative z-10 px-6 py-10 lg:pl-[6vw] lg:pr-6">
              <h1 className="text-left text-3xl lg:text-[44px] mt-0 text-white font-bold">
                {data.heroTitle || data.bannerTitle || data.title}
              </h1>
              <p className="text-white text-lg lg:text-2xl mt-[18px]">
                {data.heroSubtitle || data.bannerSubtitle}
              </p>

              {isNonEmptyArray(data.heroFeaturesList) && (
                <ul className="text-white text-base lg:text-xl mt-[18px] list-none p-0">
                  {data.heroFeaturesList.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 mb-2"><Icons.CheckCircle size={20} className="text-blue-400" /> <span>{feature}</span></li>
                  ))}
                </ul>
              )}

              {/* Contact Button */}
              <a
                href="/contact-us"
                className="mt-6 bg-[#007BFF] text-white py-3 px-6 rounded-lg text-lg lg:text-xl no-underline inline-block w-fit transition-all shadow-md hover:bg-[#0056b3]"
              >
                Start Your Journey
              </a>
            </div>

            {/* Right Content Section - Contact Form */}
            <div className="flex-1 flex items-center justify-center relative z-10 p-6 lg:pr-[6vw] lg:pl-6">
              <div
                style={{
                  width: "100%",
                  maxWidth: 400,
                  background: "rgba(255,255,255,0.97)",
                  borderRadius: 16,
                  boxShadow: "0 8px 32px rgba(0,0,0,0.10)",
                }}
              >
                <ContactForm buttonText="Contact Us" />
              </div>
            </div>
          </div>
        );
      })() : (
        // Default Centered Banner
        <div style={styles.banner}>
          {(data.img || data.image) && (() => {
            const mediaSrc = data.img || data.image;
            const isVideo = mediaSrc.endsWith(".mp4") || mediaSrc.endsWith(".webm");

            return isVideo ? (
              <video
                src={mediaSrc}
                autoPlay
                muted
                loop
                playsInline
                style={{
                  ...styles.bannerImage,
                  objectFit: "cover",
                  width: "100%",
                  height: "100%",
                }}
              />
            ) : (
              <img
                src={mediaSrc}
                alt={data.title || "Service Banner"}
                style={styles.bannerImage}
              />
            );
          })()}

          <div style={styles.bannerContent}>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 text-white">
              {data.bannerTitle || data.title}
            </h1>
            {data.bannerSubtitle && (
              <p className="text-lg sm:text-xl font-light mb-3 text-white/95">{data.bannerSubtitle}</p>
            )}
            {data.bannerDescription && (
              <p className="mb-4 text-base sm:text-lg text-white/90">{data.bannerDescription}</p>
            )}

            {isNonEmptyArray(data.heroFeatures) && (
              <ul className="list-none p-0 flex flex-wrap justify-center gap-3 mb-4 text-base sm:text-lg">
                {data.heroFeatures.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <Icons.CheckCircle size={20} className="text-emerald-400 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            )}

            {renderCtaButton("Start Your Journey")}
          </div>
        </div>
      )}

      {/* <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "400px", width: "100%" }}>
        <div style={{ width: "100%", maxWidth: "500px" }}>
          <ContactForm />
        </div>
      </div> */}
      {/* Executive Intro Overview Section */}
      {isDetailedPage && isNonEmptyString(data.introText) && (
        <section className="py-10 sm:py-14 bg-gradient-to-b from-white via-slate-50/50 to-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-slate-200/90 shadow-[0_10px_35px_rgba(0,22,89,0.05)] relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#001659] via-[#FF5E14] to-[#001659]" />
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#FF5E14]/10 text-[#FF5E14] border border-[#FF5E14]/20 uppercase tracking-wider mb-4">
                Executive Overview & Methodology
              </div>
              <div className="text-slate-700 text-base sm:text-lg leading-relaxed space-y-4">
                {renderParagraphs(data.introText)}
              </div>
            </div>
          </div>
        </section>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        {/* Conditional Rendering based on Page Type */}
        {isDetailedPage ? (
          <>
            {/* Why Choose Us Section */}
            {data.whyChoose &&
              (isNonEmptyString(data.whyChoose.content) ||
                isNonEmptyString(data.whyChoose.subText) ||
                data.whyChoose.buttonText) && (
                <section className="py-12 sm:py-16 text-center bg-gradient-to-br from-slate-50 via-white to-blue-50/30 rounded-3xl my-8 sm:my-12 px-6 sm:px-10 border border-slate-200/80 shadow-[0_8px_30px_rgba(0,22,89,0.04)]">
                  {(isNonEmptyString(data.whyChoose.content) ||
                    isNonEmptyString(data.whyChoose.subText) ||
                    data.whyChoose.buttonText) &&
                    renderSectionTitle(
                      data.whyChoose.title || "Why Choose Tetrahedron?"
                    )}
                  <div className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto mb-6">
                    {renderParagraphs(data.whyChoose.content)}
                  </div>
                  {data.whyChoose.subTitle && (
                    <h3 className="text-xl sm:text-2xl font-bold text-[#001659] mt-6 mb-3">
                      {data.whyChoose.subTitle}
                    </h3>
                  )}
                  <div className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto mb-8">
                    {renderParagraphs(data.whyChoose.subText)}
                  </div>
                  {renderCtaButton(
                    data.whyChoose.buttonText || "Book a Consultation"
                  )}
                </section>
              )}

            {/* Improvement Areas Section (Generic Info Cards) */}
            {isNonEmptyArray(data.improvementAreas) && (
              <section style={styles.dynamicSection} className="text-center">
                {/* --- MODIFIED: Conditional Title --- */}
                {isNonEmptyArray(data.improvementAreas) &&
                  renderSectionTitle(
                    data.improvementAreas.title || "Key Improvement Areas"
                  )}
                <div
                  className={`grid gap-6 ${
                    data.improvementAreas.length === 4
                      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
                      : data.improvementAreas.length === 2
                      ? "grid-cols-1 md:grid-cols-2"
                      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                  }`}
                >
                  {data.improvementAreas.map((item, index) => {
                    return (
                    <div key={index}>
                      <div
                        style={{
                          ...styles.infoCard,
                          ...(hoveredCard === `improve-${index}`
                            ? styles.infoCardHover
                            : {}),
                        }}
                        onMouseEnter={() => setHoveredCard(`improve-${index}`)}
                        onMouseLeave={() => setHoveredCard(null)}
                      >
                        {item.icon && getIcon(item.icon)}
                        {item.img && (
                          <img
                            src={item.img}
                            alt={item.title || `Improvement Area ${index + 1}`}
                            style={styles.infoCardImage}
                          />
                        )}
                        <h5 style={styles.infoCardTitle}>
                          {typeof item === "string" ? item : item.title}
                        </h5>
                        {item.desc && (
                          <p style={styles.infoCardText}>{item.desc}</p>
                        )}
                      </div>
                    </div>
                  );})}
                </div>
              </section>
            )}

            {/* About Section with Image */}
            {data.aboutSection &&
              (isNonEmptyString(data.aboutSection.text) ||
                data.aboutSection.image) && (
                <section style={styles.dynamicSection}>
                  {/* --- MODIFIED: Conditional Title --- */}
                  {(isNonEmptyString(data.aboutSection.text) ||
                    data.aboutSection.image) &&
                    data.aboutSection.title &&
                    renderSectionTitle(data.aboutSection.title)}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    {data.aboutSection.image && (
                      <div className="md:col-span-6">
                        <img
                          src={data.aboutSection.image}
                          alt={data.aboutSection.title || "About Section Image"}
                          className="w-full h-auto rounded-lg shadow-md"
                        />
                      </div>
                    )}
                    {isNonEmptyString(data.aboutSection.text) && (
                      <div
                        className={
                          data.aboutSection.image ? "md:col-span-6" : "md:col-span-12"
                        }
                      >
                        <div className="text-base sm:text-lg leading-relaxed">
                          {renderParagraphs(data.aboutSection.text)}
                        </div>
                      </div>
                    )}
                  </div>
                </section>
              )}

            {/* Objectives Section (Generic Info Cards with Images) */}
            {data.objectives && isNonEmptyArray(data.objectives.items) && (
              <section style={styles.dynamicSection} className="text-center">
                {/* --- MODIFIED: Conditional Title --- */}
                {isNonEmptyArray(data.objectives.items) &&
                  renderSectionTitle(data.objectives.title || "Our Objectives")}
                <div
                  className={`grid gap-6 ${
                    data.objectives.items.length === 4
                      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
                      : data.objectives.items.length === 2
                      ? "grid-cols-1 md:grid-cols-2"
                      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                  }`}
                >
                  {data.objectives.items.map((item, index) => {
                    return (
                    <div key={index}>
                      <div
                        style={{
                          ...styles.infoCard,
                          ...(hoveredCard === `obj-${index}`
                            ? styles.infoCardHover
                            : {}),
                        }}
                        onMouseEnter={() => setHoveredCard(`obj-${index}`)}
                        onMouseLeave={() => setHoveredCard(null)}
                      >
                        {item.img && (
                          <img
                            src={item.img}
                            alt={item.title}
                            style={styles.infoCardImage}
                          />
                        )}
                        {item.icon && getIcon(item.icon)}
                        <h5 style={styles.infoCardTitle}>{item.title}</h5>
                        {item.desc && (
                          <p style={styles.infoCardText}>{item.desc}</p>
                        )}
                      </div>
                    </div>
                  );})}
                </div>
              </section>
            )}

            {/* Challenges Section (Circular Images or Info Cards) */}
            {data.challenges &&
              (isNonEmptyArray(data.challenges.items) ||
                isNonEmptyString(data.challenges.introText) ||
                isNonEmptyString(data.challenges.outroText)) && (
                <section
                  style={{
                    ...styles.dynamicSection,
                    ...styles.dynamicSectionBgLight,
                  }}
                  className="text-center"
                >
                  {/* --- MODIFIED: Conditional Title --- */}
                  {(isNonEmptyArray(data.challenges.items) ||
                    isNonEmptyString(data.challenges.introText) ||
                    isNonEmptyString(data.challenges.outroText)) &&
                    renderSectionTitle(
                      data.challenges.title || "Common Challenges"
                    )}
                  {isNonEmptyString(data.challenges.introText) && (
                    <div className="text-base sm:text-lg mx-auto mb-6 max-w-3xl">
                      {renderParagraphs(data.challenges.introText)}
                    </div>
                  )}

                  {isNonEmptyArray(data.challenges.items) && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 mb-6">
                      {data.challenges.items.map((item, index) => (
                        <div key={index} className="text-center">
                          {item.img && (
                            <img
                              src={item.img}
                              alt={item.title}
                              className="rounded-full shadow-sm mb-2 mx-auto block"
                              style={{
                                width: "150px",
                                height: "150px",
                                objectFit: "cover",
                              }}
                            />
                          )}
                          {item.icon && getIcon(item.icon)}
                          <h6 className="font-semibold mt-2 text-sm sm:text-base">{item.title}</h6>
                          {item.desc && (
                            <p style={{ fontSize: "0.9rem" }}>{item.desc}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {isNonEmptyString(data.challenges.outroText) && (
                    <div className="text-base sm:text-lg text-center mx-auto mt-6 max-w-3xl">
                      {renderParagraphs(data.challenges.outroText)}
                    </div>
                  )}
                </section>
              )}

            {/* Comparison Section (Table + Text) */}
            {data.comparison &&
              (isNonEmptyArray(data.comparison.table) ||
                isNonEmptyString(data.comparison.textContent)) && (
                <section style={styles.dynamicSection}>
                  {/* --- MODIFIED: Conditional Title --- */}
                  {(isNonEmptyArray(data.comparison.table) ||
                    isNonEmptyString(data.comparison.textContent)) &&
                    renderSectionTitle(data.comparison.title || "Comparison")}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                    {isNonEmptyArray(data.comparison.table) && (
                      <div className="md:col-span-7">
                        <div className="overflow-x-auto">
                          <table style={styles.comparisonTable}>
                            <thead>
                              <tr>
                                {Object.keys(data.comparison.table[0]).map(
                                  (header) => (
                                    <th
                                      key={header}
                                      style={{
                                        ...styles.comparisonTableThTd,
                                        ...styles.comparisonTableTh,
                                      }}
                                    >
                                      {header}
                                    </th>
                                  )
                                )}
                              </tr>
                            </thead>
                            <tbody>
                              {data.comparison.table.map((row, rowIndex) => (
                                <tr
                                  key={rowIndex}
                                  style={
                                    rowIndex % 2 !== 0
                                      ? styles.comparisonTableTrOdd
                                      : {}
                                  }
                                >
                                  {Object.values(row).map((cell, cellIndex) => (
                                    <td
                                      key={cellIndex}
                                      style={{
                                        ...styles.comparisonTableThTd,
                                        ...(rowIndex ===
                                          data.comparison.table.length - 1
                                          ? styles.comparisonTableTrLastTd
                                          : {}),
                                        ...(cellIndex === 0
                                          ? styles.comparisonTableTdFirst
                                          : {}),
                                        ...(cellIndex ===
                                          Object.values(row).length - 1
                                          ? styles.comparisonTableTdLast
                                          : {}),
                                      }}
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                    {isNonEmptyString(data.comparison.textContent) && (
                      <div
                        className={
                          isNonEmptyArray(data.comparison.table)
                            ? "md:col-span-5"
                            : "md:col-span-12"
                        }
                      >
                        <div className="p-3 text-base sm:text-lg leading-relaxed">
                          {renderParagraphs(data.comparison.textContent)}
                        </div>
                      </div>
                    )}
                  </div>
                </section>
              )}

            {/* Dojo 1.0 vs 2.0 Comparison Section */}
            {data.comparisonDojo1vs2 &&
              (data.comparisonDojo1vs2.image ||
                isNonEmptyArray(data.comparisonDojo1vs2.points)) && (
                <section className="my-14 sm:my-20">
                  <div className="text-center mb-8">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#FF5E14]/10 text-[#FF5E14] border border-[#FF5E14]/20 uppercase tracking-wider mb-2">
                      Generational Evolution
                    </span>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#001659] tracking-tight">
                      {data.comparisonDojo1vs2.title || "Dojo 1.0 vs. Dojo 2.0: Key Differences"}
                    </h2>
                    <div className="w-16 h-1 bg-[#FF5E14] mx-auto mt-3 rounded-full" />
                  </div>

                  {data.comparisonDojo1vs2.image && (
                    <div className="w-full flex justify-center items-center text-center my-6">
                      <img
                        src={data.comparisonDojo1vs2.image}
                        alt="Dojo 1.0 vs Dojo 2.0 Comparison Chart"
                        className="mx-auto block max-w-full lg:max-w-[850px] h-auto rounded-2xl shadow-lg border border-slate-200/80 object-contain"
                      />
                    </div>
                  )}

                  {isNonEmptyArray(data.comparisonDojo1vs2.points) && (
                    <div className="max-w-5xl mx-auto rounded-2xl overflow-hidden border border-slate-200/90 shadow-[0_8px_30px_rgba(0,22,89,0.06)] bg-white">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr>
                              <th className="bg-[#001659] text-white font-extrabold text-xs sm:text-sm p-4 w-1/4">
                                Dimension / Feature
                              </th>
                              <th className="bg-slate-800 text-slate-100 font-extrabold text-xs sm:text-sm p-4 w-[37.5%]">
                                <div className="flex items-center gap-1.5">
                                  <span>Dojo 1.0</span>
                                  <span className="text-[10px] font-semibold text-slate-300 bg-white/10 px-2 py-0.5 rounded-full">
                                    Physical / Manual
                                  </span>
                                </div>
                              </th>
                              <th className="bg-gradient-to-r from-[#FF5E14] to-[#ff7a29] text-white font-extrabold text-xs sm:text-sm p-4 w-[37.5%]">
                                <div className="flex items-center gap-1.5">
                                  <span>Dojo 2.0</span>
                                  <span className="text-[10px] font-bold text-orange-950 bg-white/30 px-2 py-0.5 rounded-full">
                                    Industry 4.0 / Digital
                                  </span>
                                </div>
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {data.comparisonDojo1vs2.points.map((point, index) => (
                              <tr
                                key={index}
                                className={`transition-colors hover:bg-orange-50/30 ${
                                  index % 2 === 1 ? "bg-slate-50/50" : "bg-white"
                                }`}
                              >
                                <td className="p-3.5 sm:p-4 text-xs sm:text-sm font-bold text-[#001659]">
                                  {point.feature}
                                </td>
                                <td className="p-3.5 sm:p-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                                  {point.dojo1}
                                </td>
                                <td className="p-3.5 sm:p-4 text-xs sm:text-sm font-semibold text-[#001659] leading-relaxed bg-orange-50/20">
                                  <span className="inline-flex items-start gap-1.5">
                                    <span className="text-[#FF5E14] font-bold mt-0.5">✓</span>
                                    <span>{point.dojo2}</span>
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </section>
              )}

            {/* Feedback Section (Text + Video) */}
            {data.feedback &&
              (isNonEmptyString(data.feedback.textContent) ||
                data.feedback.videoUrl) && (
                <section
                  style={{
                    ...styles.dynamicSection,
                    ...styles.dynamicSectionBgLight,
                  }}
                >
                  {/* --- MODIFIED: Conditional Title --- */}
                  {(isNonEmptyString(data.feedback.textContent) ||
                    data.feedback.videoUrl) &&
                    renderSectionTitle(
                      data.feedback.title || "Client Feedback"
                    )}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    {isNonEmptyString(data.feedback.textContent) && (
                      <div
                        className={
                          data.feedback.videoUrl ? "md:col-span-6" : "md:col-span-12"
                        }
                      >
                        <div className="text-base sm:text-lg leading-relaxed">
                          {renderParagraphs(data.feedback.textContent)}
                        </div>
                      </div>
                    )}
                    {data.feedback.videoUrl && (
                      <div className="md:col-span-6">
                        <div className="aspect-video rounded-lg shadow-md overflow-hidden">
                          <video
                            controls
                            src={data.feedback.videoUrl}
                            className="w-full h-full object-cover"
                          >
                            Your browser does not support the video tag.
                          </video>
                        </div>
                      </div>
                    )}
                    {!data.feedback.videoUrl &&
                      isNonEmptyString(data.feedback.textContent) && ( // Placeholder if only text exists
                        <div className="md:col-span-6 text-center text-slate-500 italic">
                          <Icons.VideoOff size={50} className="mb-2 mx-auto" />
                          <p>Video testimonial coming soon.</p>
                        </div>
                      )}
                  </div>
                </section>
              )}

            {/* Industries Served / Project Highlights (Grid of Images) */}
            {/* Handles both data.industries (array of strings) and data.industriesServed (object with images array) */}
            {(isNonEmptyArray(data.industries) ||
              (data.industriesServed &&
                isNonEmptyArray(data.industriesServed.images))) && (
                <section
                  className="text-center py-10 px-4 w-full mx-auto mb-16"
                  style={{
                    maxWidth: "min(70vw, 1200px)",
                    margin: "0 auto 4rem auto",
                  }}
                >
                  <h2
                    style={{
                      fontSize: "clamp(1.75rem, 3vw, 2.375rem)",
                      fontWeight: "800",
                      color: "#00265b",
                      marginBottom: "30px",
                      fontFamily: "var(--font-poppins, 'Poppins', sans-serif)",
                    }}
                  >
                    {data.industriesServed?.title ||
                      data.industriesTitle ||
                      "Industries We Serve"}
                  </h2>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        (data.industriesServed?.images || data.industries).length === 3
                          ? "repeat(auto-fit, minmax(280px, 1fr))"
                          : "repeat(auto-fit, minmax(200px, 1fr))",
                      gap: "20px",
                      justifyContent: "center",
                      alignItems: "center",
                      marginTop: "30px",
                    }}
                  >
                    {(data.industriesServed?.images || data.industries).map(
                      (imgSrc, idx) => (
                        <img
                          key={idx}
                          src={
                            typeof imgSrc === "string"
                              ? imgSrc
                              : imgSrc.url /* Handle object if needed */
                          }
                          className="img-fluid"
                          alt={
                            typeof imgSrc === "string"
                              ? `Industry ${idx + 1}`
                              : imgSrc.alt || `Industry ${idx + 1}`
                          }
                          style={{
                            width: "100%",
                            height: "auto",
                            borderRadius: "10px",
                            display: "block",
                          }}
                        />
                      )
                    )}
                  </div>
                </section>
              )}

            {/* Core Strengths / Features (Card Layout) */}
            {isNonEmptyArray(data.features) && ( // Check if the features array itself exists and is not empty
              <section style={styles.dynamicSection}>
                {/* --- MODIFIED: Conditional Title --- */}
                {/* Title shown only if features array has items */}
                {isNonEmptyArray(data.features) && (
                  <div className="text-center">
                    {renderSectionTitle(
                      data.featuresTitle || "Our Core Strengths"
                    )}
                  </div> // Assuming title comes from data.featuresTitle or is static
                )}
                <div
                  className={`w-full max-w-7xl mx-auto grid gap-6 ${
                    data.features.length === 1
                      ? "grid-cols-1 max-w-xl mx-auto"
                      : data.features.length === 2
                      ? "grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto"
                      : data.features.length === 4
                      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
                      : data.features.length === 3
                      ? "grid-cols-1 md:grid-cols-3"
                      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                  }`}
                >
                  {data.features.map((feature, idx) => {
                    const IconComponent = feature.icon ? Icons[feature.icon] : null;
                    return (
                      <div
                        key={idx}
                        className="group bg-white rounded-2xl p-6 lg:p-7 border border-slate-200/90 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_36px_rgba(0,34,68,0.1)] hover:-translate-y-1.5 hover:border-blue-500/40 transition-all duration-300 flex flex-col justify-between text-left"
                      >
                        <div>
                          {IconComponent && (
                            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-5 group-hover:bg-blue-600 group-hover:text-white group-hover:scale-105 transition-all duration-300 shadow-xs">
                              <IconComponent size={24} />
                            </div>
                          )}
                          <h4 className="text-lg font-bold text-slate-900 mb-2.5 group-hover:text-blue-600 transition-colors duration-200 leading-snug">
                            {feature.title}
                          </h4>
                          <p className="text-slate-600 text-sm lg:text-[15px] leading-relaxed m-0">
                            {feature.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Target Audience Section */}
            {data.targetAudience && isNonEmptyArray(data.targetAudience.list) && (
              <section style={{ ...styles.dynamicSection, ...styles.dynamicSectionBgLight }} className="text-center">
                {renderSectionTitle(data.targetAudience.title || "Who Should Attend?")}
                {data.targetAudience.introText && (
                  <div className="text-base sm:text-lg text-center mx-auto mb-4 max-w-3xl">
                    {renderParagraphs(data.targetAudience.introText)}
                  </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 max-w-5xl mx-auto my-6 px-3">
                  {data.targetAudience.list.filter(isNonEmptyString).map((item, index) => (
                    <div
                      key={index}
                      className="group flex items-center gap-3.5 p-3.5 px-4 bg-white rounded-xl border border-slate-200/90 shadow-xs hover:shadow-md hover:border-blue-500/40 hover:-translate-y-0.5 transition-all duration-200 text-left"
                    >
                      <div className="w-10 h-10 rounded-lg bg-blue-50/90 text-blue-600 flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-200 shadow-xs">
                        <Icons.UserCheck size={19} />
                      </div>
                      <span className="text-slate-800 font-medium text-sm sm:text-[15px] leading-snug group-hover:text-blue-900 transition-colors duration-200">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
                {data.targetAudience.prerequisite && (
                  <div className="flex justify-center mt-6 px-3">
                    <div className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-blue-50/90 border border-blue-200/80 rounded-full text-blue-900 text-sm font-medium shadow-xs">
                      <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                      <span>{data.targetAudience.prerequisite}</span>
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* Pillars / Consulting Areas / Key Elements (Modernized Tabs Layout) */}
            {isNonEmptyArray(data.pillars) && (
              <section className="my-14 sm:my-20">
                <div className="text-center mb-8 sm:mb-12">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#FF5E14]/10 text-[#FF5E14] border border-[#FF5E14]/20 uppercase tracking-wider mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF5E14] animate-pulse" />
                    Core Modules & Specializations
                  </span>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#001659] tracking-tight">
                    {data.pillars.title || "Consulting Areas"}
                  </h2>
                  <div className="w-16 h-1 bg-[#FF5E14] mx-auto mt-3 rounded-full" />
                </div>

                <div className="flex flex-col lg:flex-row items-stretch gap-4 sm:gap-6 max-w-6xl mx-auto">
                  {/* Left Column: Interactive Tab Navigation */}
                  <div className="w-full lg:w-[360px] shrink-0 flex flex-col gap-2.5">
                    {data.pillars.map((pillar, index) => {
                      const isActive = activeTab === index;
                      return (
                        <button
                          key={index}
                          type="button"
                          onClick={() => setActiveTab(index)}
                          className={`w-full text-left p-3.5 sm:p-4 rounded-xl transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer border ${
                            isActive
                              ? "bg-[#001659] text-white shadow-md shadow-[#001659]/20 border-l-4 border-l-[#FF5E14] border-slate-700/50 translate-x-1"
                              : "bg-white hover:bg-slate-50 text-slate-700 hover:text-[#001659] border-slate-200/80 shadow-2xs hover:border-slate-300"
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className={`w-6 h-6 rounded-md text-[11px] font-extrabold flex items-center justify-center shrink-0 ${
                                isActive
                                  ? "bg-white/15 text-orange-300"
                                  : "bg-slate-100 text-slate-500 group-hover:bg-[#001659] group-hover:text-white"
                              }`}
                            >
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <span
                              className={`text-[13.5px] sm:text-sm font-semibold truncate ${
                                isActive ? "text-white" : "text-slate-700"
                              }`}
                            >
                              {pillar.title}
                            </span>
                          </div>
                          <Icons.ChevronRight
                            className={`w-4 h-4 shrink-0 transition-transform ${
                              isActive
                                ? "text-[#FF5E14] translate-x-0.5"
                                : "text-slate-300"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>

                  {/* Right Column: Modern Active Card Showcase */}
                  <div className="flex-1 bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-200/90 shadow-[0_12px_40px_rgba(0,22,89,0.06)] flex flex-col justify-between relative overflow-hidden">
                    {/* Background Decorative Accent */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-orange-100/40 via-blue-50/20 to-transparent rounded-bl-full pointer-events-none" />

                    <div className="relative z-10">
                      {/* Active Tab Badge & Counter */}
                      <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-[#001659] border border-blue-200/60 uppercase tracking-wider">
                          Module {String(activeTab + 1).padStart(2, "0")} of {String(data.pillars.length).padStart(2, "0")}
                        </span>
                        <span className="text-xs font-medium text-slate-400">
                          Industry 4.0 Standard
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#001659] tracking-tight leading-snug mb-4">
                        {data.pillars[activeTab]?.title}
                      </h3>

                      {/* Content Body */}
                      <div className="text-slate-600 text-base sm:text-[17px] leading-relaxed mb-6 font-normal">
                        {renderParagraphs(data.pillars[activeTab]?.content)}
                      </div>

                      {/* Practical Implementation Value Cards */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-6 pt-2 border-t border-slate-100">
                        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-left">
                          <span className="text-[11px] font-bold text-[#FF5E14] uppercase tracking-wider block mb-0.5">
                            Deployment
                          </span>
                          <span className="text-xs font-semibold text-slate-800">
                            Turnkey Setup & Integration
                          </span>
                        </div>
                        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-left">
                          <span className="text-[11px] font-bold text-[#FF5E14] uppercase tracking-wider block mb-0.5">
                            Outcome
                          </span>
                          <span className="text-xs font-semibold text-slate-800">
                            Zero-Defect Standard Work
                          </span>
                        </div>
                        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-left">
                          <span className="text-[11px] font-bold text-[#FF5E14] uppercase tracking-wider block mb-0.5">
                            Validation
                          </span>
                          <span className="text-xs font-semibold text-slate-800">
                            Certified Skill Verification
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Bottom CTA Row */}
                    <div className="relative z-10 pt-5 mt-2 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="text-left">
                        <span className="text-xs sm:text-sm font-bold text-[#001659] block">
                          Looking to implement this in your manufacturing plant?
                        </span>
                        <span className="text-xs text-slate-400">
                          Get a tailored architecture blueprint & ROI calculation.
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setModalButtonText("Book a Consultation");
                          setModalOpen(true);
                        }}
                        style={{ fontSize: "13.5px" }}
                        className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF5E14] via-[#ff6a1a] to-[#ff7a29] hover:from-[#e04d00] hover:to-[#FF5E14] text-white text-[13.5px] font-bold px-5 py-3 shadow-[0_4px_14px_rgba(255,94,20,0.3)] hover:shadow-[0_6px_20px_rgba(255,94,20,0.45)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 whitespace-nowrap cursor-pointer border-0 leading-tight shrink-0"
                      >
                        <span>Book a Consultation</span>
                        <Icons.ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* Certification Section */}
            {data.certification &&
              (isNonEmptyString(data.certification.content) ||
                isNonEmptyArray(data.certification.process) ||
                isNonEmptyString(data.certification.note)) && (
                <section
                  style={{
                    ...styles.dynamicSection,
                    ...styles.certificationSection,
                  }}
                >
                  <div className="max-w-7xl mx-auto px-4">
                    {/* --- MODIFIED: Conditional Title --- */}
                    {(isNonEmptyString(data.certification.content) ||
                      isNonEmptyArray(data.certification.process) ||
                      isNonEmptyString(data.certification.note)) && (
                        <div className="text-center">
                          {renderSectionTitle(
                            data.certification.title || "Certification"
                          )}
                        </div>
                      )}
                    {isNonEmptyString(data.certification.content) && (
                      <div className="mb-4 text-base sm:text-lg text-center mx-auto max-w-3xl">
                        {renderParagraphs(data.certification.content)}
                      </div>
                    )}

                    {isNonEmptyArray(data.certification.process) && (
                      <>
                        <h4 className="mb-4 text-center font-semibold text-lg">
                          {data.certification.subtitle ||
                            "Certification Process"}
                        </h4>
                        <div className="max-w-4xl mx-auto">
                          <div>
                            {/* Using ol for semantic ordered list */}
                            <ol className="list-none p-0 m-0">
                              {data.certification.process.map((step, idx) => (
                                <li key={idx} style={styles.stepItem}>
                                  <div style={styles.stepNumber}>{idx + 1}</div>
                                  <div>{step}</div>
                                </li>
                              ))}
                            </ol>
                          </div>
                        </div>
                      </>
                    )}

                    {isNonEmptyString(data.certification.note) && (
                      <div className="mt-6 p-4 rounded-xl bg-sky-50 border border-sky-200 text-sky-900 text-center">
                        <p className="mb-0 font-medium">
                          {data.certification.note}
                        </p>
                      </div>
                    )}
                  </div>
                </section>
              )}

            {/* Implementation Process Section (Similar to Certification Steps) */}
            {data.implementationProcess &&
              (data.implementationProcess.image ||
                isNonEmptyArray(data.implementationProcess.steps) ||
                isNonEmptyArray(data.implementationProcess.process)) && (
                <section style={styles.dynamicSection}>
                  {/* --- MODIFIED: Conditional Title --- */}
                  {(data.implementationProcess.image ||
                    isNonEmptyArray(data.implementationProcess.steps) ||
                    isNonEmptyArray(data.implementationProcess.process)) && (
                      <div className="text-center mb-8">
                        {renderSectionTitle(
                          data.implementationProcess.title || "Our Approach"
                        )}
                      </div>
                    )}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    {data.implementationProcess.image && (
                      <div className="md:col-span-5 text-center">
                        <img
                          src={data.implementationProcess.image}
                          alt="Implementation Process"
                          className="w-full h-auto rounded-lg shadow-sm mx-auto"
                        />
                      </div>
                    )}
                    {/* Render steps if they exist */}
                    {isNonEmptyArray(data.implementationProcess.steps) && (
                      <div
                        className={
                          data.implementationProcess.image
                            ? "md:col-span-7"
                            : "md:col-span-12"
                        }
                      >
                        <ol className="list-none p-0 m-0">
                          {data.implementationProcess.steps.map((step, idx) => (
                            <li key={idx} style={styles.stepItem}>
                              <div style={styles.stepNumber}>{idx + 1}</div>
                              <div>{step}</div>
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}
                    {/* Render process (alternative key) if steps don't exist but process does */}
                    {!isNonEmptyArray(data.implementationProcess.steps) &&
                      isNonEmptyArray(data.implementationProcess.process) && (
                        <div
                          className={
                            data.implementationProcess.image
                              ? "md:col-span-7"
                              : "md:col-span-12"
                          }
                        >
                          <ol className="list-none p-0 m-0">
                            {data.implementationProcess.process.map(
                              (step, idx) => (
                                <li key={idx} style={styles.stepItem}>
                                  <div style={styles.stepNumber}>{idx + 1}</div>
                                  <div>{step}</div>
                                </li>
                              )
                            )}
                          </ol>
                        </div>
                      )}
                  </div>
                </section>
              )}

            {/* Case Study Section (Handles single or multiple studies, old and new formats) */}
            {(() => {
              // Create a unified array of studies first to check if there's anything to display
              let studies = [];
              if (
                data.caseStudies &&
                isNonEmptyArray(data.caseStudies.studies)
              ) {
                studies = data.caseStudies.studies;
              } else if (
                data.caseStudy &&
                typeof data.caseStudy === "object" &&
                Object.keys(data.caseStudy).length > 0
              ) {
                // Check if single case study has *some* content
                const cs = data.caseStudy;
                const outcomes = data.outcomes || {};
                if (
                  isNonEmptyString(cs.content) ||
                  isNonEmptyArray(cs.challenges || outcomes.challenges) ||
                  isNonEmptyArray(cs.approach || outcomes.approach) ||
                  isNonEmptyArray(cs.results || outcomes.results)
                ) {
                  studies = [{ ...cs, outcomes }];
                }
              }
              const hasCaseStudies = studies.length > 0;

              return (
                hasCaseStudies && (
                  <section
                    style={{
                      ...styles.dynamicSection,
                      ...styles.caseStudySection,
                    }}
                  >
                    <div className="max-w-7xl mx-auto px-4">
                      {/* --- MODIFIED: Conditional Title (based on hasCaseStudies) --- */}
                      {hasCaseStudies && (
                        <div className="text-center">
                          {renderSectionTitle(
                            data.caseStudies?.title ||
                            data.caseStudy?.title ||
                            "Case Study"
                          )}
                        </div>
                      )}

                      {/* Render the studies */}
                      {studies.map((study, studyIndex) => {
                        const challenges =
                          study.challenges || study.outcomes?.challenges || [];
                        const approach =
                          study.approach || study.outcomes?.approach || [];
                        const results =
                          study.results || study.outcomes?.results || [];
                        const hasCardContent =
                          isNonEmptyArray(challenges) ||
                          isNonEmptyArray(approach) ||
                          isNonEmptyArray(results);

                        // Render only if the study itself has content (title/company/text or card content)
                        if (
                          isNonEmptyString(study.title) ||
                          isNonEmptyString(study.company) ||
                          isNonEmptyString(study.content) ||
                          hasCardContent
                        ) {
                          return (
                            <div
                              key={studyIndex}
                              className={`mb-10 ${studyIndex < studies.length - 1
                                ? "border-b border-slate-200 pb-8"
                                : ""
                                }`}
                            >
                              {study.title && (
                                <h4 className="mb-1 text-xl font-semibold text-[#001659]">
                                  {study.title}
                                </h4>
                              )}
                              {study.company && (
                                <h6 className="text-slate-500 mb-3 text-sm font-medium">
                                  {study.company}
                                </h6>
                              )}
                              {isNonEmptyString(study.content) && (
                                <div className="mb-4 text-base sm:text-lg">
                                  {renderParagraphs(study.content)}
                                </div>
                              )}

                              {hasCardContent && (
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                                  {/* Challenges */}
                                  {isNonEmptyArray(challenges) && (
                                    <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden flex flex-col">
                                      <div className="bg-red-600 text-white px-5 py-3">
                                        <h5 className="mb-0 font-semibold text-base text-white">
                                          Challenges
                                        </h5>
                                      </div>
                                      <div className="p-5 flex-1">
                                        <ul className="list-none p-0 m-0 space-y-2.5">
                                          {challenges.map((item, idx) => (
                                            <li
                                              key={idx}
                                              className="flex items-start gap-2.5 text-sm text-slate-700"
                                            >
                                              <Icons.XCircle
                                                size={18}
                                                className="text-red-600 shrink-0 mt-0.5"
                                              />
                                              <span>{item}</span>
                                            </li>
                                          ))}
                                        </ul>
                                      </div>
                                    </div>
                                  )}
                                  {/* Approach */}
                                  {isNonEmptyArray(approach) && (
                                    <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden flex flex-col">
                                      <div className="bg-blue-600 text-white px-5 py-3">
                                        <h5 className="mb-0 font-semibold text-base text-white">
                                          Approach
                                        </h5>
                                      </div>
                                      <div className="p-5 flex-1">
                                        {typeof approach === "string" ? (
                                          <p className="text-sm text-slate-700 m-0">{approach}</p>
                                        ) : (
                                          <ul className="list-none p-0 m-0 space-y-2.5">
                                            {approach.map((item, idx) => (
                                              <li
                                                key={idx}
                                                className="flex items-start gap-2.5 text-sm text-slate-700"
                                              >
                                                <Icons.ArrowRightCircle
                                                  size={18}
                                                  className="text-blue-600 shrink-0 mt-0.5"
                                                />
                                                <span>{item}</span>
                                              </li>
                                            ))}
                                          </ul>
                                        )}
                                      </div>
                                    </div>
                                  )}
                                  {/* Results */}
                                  {isNonEmptyArray(results) && (
                                    <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden flex flex-col">
                                      <div className="bg-emerald-600 text-white px-5 py-3">
                                        <h5 className="mb-0 font-semibold text-base text-white">
                                          Results
                                        </h5>
                                      </div>
                                      <div className="p-5 flex-1">
                                        <ul className="list-none p-0 m-0 space-y-2.5">
                                          {results.map((item, idx) => (
                                            <li
                                              key={idx}
                                              className="flex items-start gap-2.5 text-sm text-slate-700"
                                            >
                                              <Icons.CheckCircle
                                                size={18}
                                                className="text-emerald-600 shrink-0 mt-0.5"
                                              />
                                              <span>{item}</span>
                                            </li>
                                          ))}
                                        </ul>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          );
                        }
                        return null; // Don't render if study has no visible content
                      })}

                      {/* Read More Button (Conditional) */}
                      {data.caseStudies?.readMoreButton && (
                        <div className="text-center mt-4">
                          {renderCtaButton("Read More Case Studies")}
                        </div>
                      )}
                    </div>
                  </section>
                )
              );
            })()}

            {/* Benefits Section (List + CTA) */}
            {data.benefits &&
              (isNonEmptyArray(data.benefits.list) || data.benefits.cta) && (
                <section
                  style={{
                    ...styles.dynamicSection,
                    ...styles.dynamicSectionBgAccent,
                  }}
                >
                  <div className="max-w-7xl mx-auto px-4">
                    {/* --- MODIFIED: Conditional Title --- */}
                    {(isNonEmptyArray(data.benefits.list) ||
                      data.benefits.cta) &&
                      renderSectionTitle(data.benefits.title || "Benefits")}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                      {isNonEmptyArray(data.benefits.list) && (
                        <div
                          className={data.benefits.cta ? "md:col-span-7" : "md:col-span-12"}
                        >
                          <ul className="list-none p-0 m-0 grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {data.benefits.list.map((item, index) => (
                              <li
                                key={index}
                                className="flex items-center gap-2.5 text-base sm:text-lg"
                              >
                                <Icons.CheckSquare
                                  size={20}
                                  className="text-emerald-600 shrink-0"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {data.benefits.cta &&
                        (isNonEmptyString(data.benefits.cta.text) ||
                          isNonEmptyString(data.benefits.cta.buttonText)) && (
                          <div className="md:col-span-5 text-center md:text-left md:pl-8">
                            {isNonEmptyString(data.benefits.cta.text) && (
                              <h3 className="font-semibold text-xl mb-3">
                                {data.benefits.cta.text}
                              </h3>
                            )}
                            {renderCtaButton(
                              data.benefits.cta.buttonText || "Get Started"
                            )}
                          </div>
                        )}
                    </div>
                  </div>
                </section>
              )}

            {/* Visual Tools Section (Grid of Cards with Images) */}
            {data.visualTools &&
              (isNonEmptyArray(data.visualTools.items) ||
                isNonEmptyString(data.visualTools.introText)) && (
                <section style={styles.dynamicSection} className="text-center">
                  {/* --- MODIFIED: Conditional Title --- */}
                  {(isNonEmptyArray(data.visualTools.items) ||
                    isNonEmptyString(data.visualTools.introText)) &&
                    renderSectionTitle(
                      data.visualTools.title || "Visual Tools Examples"
                    )}
                  {isNonEmptyString(data.visualTools.introText) && (
                    <div className="text-base sm:text-lg mx-auto mb-6 max-w-3xl">
                      {renderParagraphs(data.visualTools.introText)}
                    </div>
                  )}
                  {isNonEmptyArray(data.visualTools.items) && (
                    <div
                      className={`grid gap-6 ${
                        data.visualTools.items.length === 4
                          ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
                          : data.visualTools.items.length === 2
                          ? "grid-cols-1 md:grid-cols-2"
                          : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                      }`}
                    >
                      {data.visualTools.items.map((tool, index) => {
                        return (
                        <div key={index}>
                          <div
                            style={{
                              ...styles.infoCard,
                              ...(hoveredCard === `tool-${index}`
                                ? styles.infoCardHover
                                : {}),
                            }}
                            onMouseEnter={() => setHoveredCard(`tool-${index}`)}
                            onMouseLeave={() => setHoveredCard(null)}
                          >
                            {tool.img && (
                              <img
                                src={tool.img}
                                alt={tool.title}
                                style={styles.infoCardImage}
                              />
                            )}
                            {tool.icon && getIcon(tool.icon)}
                            <h5 style={styles.infoCardTitle}>{tool.title}</h5>
                            {tool.desc && (
                              <p style={styles.infoCardText}>{tool.desc}</p>
                            )}
                          </div>
                        </div>
                      );})}
                    </div>
                  )}
                </section>
              )}

            {/* Layout Types Section (Similar to Visual Tools) */}
            {data.layoutTypes && isNonEmptyArray(data.layoutTypes.items) && (
              <section
                style={{
                  ...styles.dynamicSection,
                  ...styles.dynamicSectionBgLight,
                }}
                className="text-center"
              >
                {/* --- MODIFIED: Conditional Title --- */}
                {isNonEmptyArray(data.layoutTypes.items) &&
                  renderSectionTitle(data.layoutTypes.title || "Layout Types")}
                <div
                  className={`grid gap-6 ${
                    data.layoutTypes.items.length === 4
                      ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
                      : data.layoutTypes.items.length === 2
                      ? "grid-cols-1 md:grid-cols-2"
                      : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                  }`}
                >
                  {data.layoutTypes.items.map((layout, index) => {
                    return (
                    <div key={index}>
                      <div
                        style={{
                          ...styles.infoCard,
                          ...(hoveredCard === `layout-${index}`
                            ? styles.infoCardHover
                            : {}),
                        }}
                        onMouseEnter={() => setHoveredCard(`layout-${index}`)}
                        onMouseLeave={() => setHoveredCard(null)}
                      >
                        {layout.img && (
                          <img
                            src={layout.img}
                            alt={layout.title}
                            style={styles.infoCardImage}
                          />
                        )}
                        {layout.icon && getIcon(layout.icon)}
                        <h5 style={styles.infoCardTitle}>{layout.title}</h5>
                        {layout.desc && (
                          <p style={styles.infoCardText}>{layout.desc}</p>
                        )}
                      </div>
                    </div>
                  );})}
                </div>
              </section>
            )}

            {/* AGV Types Section (Similar to Visual Tools/Layouts) */}
            {data.agvTypes &&
              (isNonEmptyArray(data.agvTypes.items) ||
                isNonEmptyString(data.agvTypes.introText)) && (
                <section style={styles.dynamicSection} className="text-center">
                  {/* --- MODIFIED: Conditional Title --- */}
                  {(isNonEmptyArray(data.agvTypes.items) ||
                    isNonEmptyString(data.agvTypes.introText)) &&
                    renderSectionTitle(data.agvTypes.title || "Types of AGVs")}
                  {isNonEmptyString(data.agvTypes.introText) && (
                    <div className="text-base sm:text-lg mx-auto mb-6 max-w-3xl">
                      {renderParagraphs(data.agvTypes.introText)}
                    </div>
                  )}
                  {isNonEmptyArray(data.agvTypes.items) && (
                    <div
                      className={`grid gap-6 ${
                        data.agvTypes.items.length === 4
                          ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
                          : data.agvTypes.items.length === 2
                          ? "grid-cols-1 md:grid-cols-2"
                          : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                      }`}
                    >
                      {data.agvTypes.items.map((agv, index) => {
                        return (
                        <div key={index}>
                          <div
                            style={{
                              ...styles.infoCard,
                              ...(hoveredCard === `agv-${index}`
                                ? styles.infoCardHover
                                : {}),
                            }}
                            onMouseEnter={() => setHoveredCard(`agv-${index}`)}
                            onMouseLeave={() => setHoveredCard(null)}
                          >
                            {agv.img && (
                              <img
                                src={agv.img}
                                alt={agv.title}
                                style={styles.infoCardImage}
                              />
                            )}
                            {agv.icon && getIcon(agv.icon)}
                            <h5 style={styles.infoCardTitle}>{agv.title}</h5>
                            {agv.desc && (
                              <p style={styles.infoCardText}>{agv.desc}</p>
                            )}
                          </div>
                        </div>
                      );})}
                    </div>
                  )}
                </section>
              )}

            {/* AGV Applications Section (Grid of Cards with Icons) */}
            {data.applications && isNonEmptyArray(data.applications.items) && (
              <section
                style={{
                  ...styles.dynamicSection,
                  ...styles.dynamicSectionBgLight,
                }}
                className="text-center"
              >
                {/* --- MODIFIED: Conditional Title --- */}
                {isNonEmptyArray(data.applications.items) &&
                  renderSectionTitle(data.applications.title || "Applications")}
                <div
                  className={`grid gap-6 ${
                    data.applications.items.length === 4
                      ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
                      : data.applications.items.length === 2
                      ? "grid-cols-1 md:grid-cols-2"
                      : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                  }`}
                >
                  {data.applications.items.map((app, index) => {
                    return (
                    <div key={index}>
                      <div
                        style={{
                          ...styles.infoCard,
                          ...(hoveredCard === `app-${index}`
                            ? styles.infoCardHover
                            : {}),
                        }}
                        onMouseEnter={() => setHoveredCard(`app-${index}`)}
                        onMouseLeave={() => setHoveredCard(null)}
                      >
                        {app.icon && getIcon(app.icon)}
                        <h5 style={styles.infoCardTitle}>{app.title}</h5>
                        {app.desc && (
                          <p style={styles.infoCardText}>{app.desc}</p>
                        )}
                      </div>
                    </div>
                  );})}
                </div>
              </section>
            )}

            {/* Tools Used / Skills Developed / Tech Components / Use Cases / Safety Services / Audit Types (Modern Interactive Badges / Cards) */}
            {(() => {
              const sections = [
                { data: data.toolsUsed, type: "tools", defaultTitle: "Tools We Utilize", icon: "Wrench" },
                { data: data.skillsDeveloped, type: "skills", defaultTitle: "Skills Developed", icon: "GraduationCap" },
                { data: data.technologyComponents, type: "tech", defaultTitle: "Key Technology Components", icon: "Cpu" },
                { data: data.useCases, type: "useCases", defaultTitle: "Applications & Use Cases", icon: "Sparkles" },
                { data: data.safetyServices, type: "safety", defaultTitle: "Safety Services", icon: "ShieldCheck" },
                { data: data.auditTypes, type: "audit", defaultTitle: "Types of Audits", icon: "ClipboardCheck" },
              ].filter(
                (sec) =>
                  sec.data &&
                  (isNonEmptyArray(sec.data.items) ||
                    isNonEmptyString(sec.data.introText) ||
                    sec.data.image)
              );

              if (sections.length === 0) return null;

              return sections.map((sec, secIdx) => {
                const secData = sec.data;
                const items = secData.items || [];
                const introText = secData.introText;
                const title = secData.title || sec.defaultTitle;
                const image = secData.image;
                const SectionIcon = Icons[sec.icon] || Icons.CheckCircle2;

                const hasRichDescriptions = items.some(
                  (item) => item && typeof item === "object" && item.desc
                );

                return (
                  <section
                    key={secIdx}
                    style={styles.dynamicSection}
                    className="text-center my-12 sm:my-16"
                  >
                    {renderSectionTitle(title)}

                    {image && (
                      <div className="flex justify-center mb-8 px-4">
                        <div className="rounded-2xl overflow-hidden border border-slate-200/90 shadow-md max-w-2xl bg-white p-2">
                          <img
                            src={image}
                            alt={title}
                            className="w-full h-auto rounded-xl object-contain"
                          />
                        </div>
                      </div>
                    )}

                    {isNonEmptyString(introText) && (
                      <div className="text-slate-600 text-base sm:text-lg max-w-3xl mx-auto mb-8 leading-relaxed px-4">
                        {renderParagraphs(introText)}
                      </div>
                    )}

                    {isNonEmptyArray(items) && (
                      hasRichDescriptions ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 max-w-5xl mx-auto my-6 px-4 text-left">
                          {items.map((item, index) => {
                            const itemTitle = typeof item === "string" ? item : item.title || item.level;
                            const itemDesc = item.desc;
                            return (
                              <div
                                key={index}
                                className="group p-5 sm:p-6 bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md hover:border-[#ff5722]/40 hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between"
                              >
                                <div>
                                  <div className="flex items-center gap-3 mb-2.5">
                                    <div className="w-9 h-9 rounded-xl bg-orange-50 text-[#ff5722] flex items-center justify-center shrink-0 group-hover:bg-[#ff5722] group-hover:text-white transition-colors duration-200 shadow-xs">
                                      <SectionIcon size={18} />
                                    </div>
                                    <h5 className="text-slate-900 font-semibold text-base sm:text-lg m-0 group-hover:text-[#002244] transition-colors">
                                      {itemTitle}
                                    </h5>
                                  </div>
                                  {itemDesc && (
                                    <p className="text-slate-600 text-sm leading-relaxed m-0 pl-12">
                                      {itemDesc}
                                    </p>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="flex flex-wrap justify-center gap-3 sm:gap-3.5 max-w-5xl mx-auto my-6 px-4">
                          {items.map((item, index) => {
                            const rawText = typeof item === "string" ? item : item.title || item.level;
                            const separatorMatch = typeof rawText === "string" ? rawText.match(/^(.*?)([:–—])\s*(.*)$/) : null;
                            const hasPrefix = separatorMatch && separatorMatch[1].length < 32;
                            const prefix = hasPrefix ? separatorMatch[1] : null;
                            const rest = hasPrefix ? separatorMatch[3] : rawText;

                            return (
                              <div
                                key={index}
                                className="group flex items-center gap-3 px-4 sm:px-5 py-3 bg-white hover:bg-slate-50/90 rounded-2xl sm:rounded-full border border-slate-200/90 hover:border-[#ff5722]/50 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 text-left"
                              >
                                <div className="w-7 h-7 rounded-full bg-slate-100 text-[#002244] group-hover:bg-[#ff5722] group-hover:text-white flex items-center justify-center shrink-0 transition-colors duration-200 shadow-xs">
                                  <SectionIcon size={14} />
                                </div>
                                <span className="text-slate-800 font-medium text-sm sm:text-[15px] leading-snug group-hover:text-slate-900">
                                  {prefix ? (
                                    <>
                                      <strong className="text-slate-900 font-semibold">{prefix}: </strong>
                                      <span>{rest}</span>
                                    </>
                                  ) : (
                                    rawText
                                  )}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      )
                    )}
                  </section>
                );
              });
            })()}

            {/* Core Concepts Section (Image + List/Cards) */}
            {data.coreConcepts &&
              (data.coreConcepts.image ||
                isNonEmptyArray(data.coreConcepts.items)) && (
                <section
                  style={{
                    ...styles.dynamicSection,
                    ...styles.dynamicSectionBgAccent,
                  }}
                  className="text-center"
                >
                  {/* --- MODIFIED: Conditional Title --- */}
                  {(data.coreConcepts.image ||
                    isNonEmptyArray(data.coreConcepts.items)) &&
                    renderSectionTitle(
                      data.coreConcepts.title || "Core Concepts"
                    )}
                  {data.coreConcepts.image && (
                    <div className="mb-6">
                      <img
                        src={data.coreConcepts.image}
                        alt={data.coreConcepts.title || "Core Concepts Image"}
                        className="w-full h-auto rounded-lg shadow-sm mx-auto"
                        style={{ maxWidth: "600px" }}
                      />
                    </div>
                  )}
                  {isNonEmptyArray(data.coreConcepts.items) && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {data.coreConcepts.items.map((concept, index) => (
                        <div key={index}>
                          <div
                            style={{ ...styles.infoCard, textAlign: "justify" }}
                          >
                            {concept.icon && getIcon(concept.icon)}
                            <h5 style={styles.infoCardTitle}>
                              {concept.title}
                            </h5>
                            {concept.desc && (
                              <p style={styles.infoCardText}>{concept.desc}</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              )}

            {/* Clients Section (Generic Image) */}
            {data.clients &&
              (data.clients.image || isNonEmptyString(data.clients.text)) && (
                <section
                  style={{
                    ...styles.dynamicSection,
                    ...styles.dynamicSectionBgLight,
                  }}
                  className="text-center"
                >
                  {/* --- MODIFIED: Conditional Title --- */}
                  {(data.clients.image ||
                    isNonEmptyString(data.clients.text)) &&
                    renderSectionTitle(data.clients.title || "Our Clients")}
                  <div className="max-w-7xl mx-auto px-4">
                    {data.clients.image && (
                      <>
                      <img
                        src={data.clients.image}
                        alt="Client Logos"
                        className="max-w-full h-auto mx-auto block"
                        style={{ maxHeight: "1000px", width: "auto" }}
                      />
                       {data.clients.image2 && (
        <img
          src={data.clients.image2}
          alt="Client Logos"
          className="max-w-full h-auto mx-auto block"
          style={{ maxHeight: "1000px", width: "auto" }}
        />
      )}
                      </>
                      
                    )}
                    {isNonEmptyString(data.clients.text) && (
                      <div className="text-base sm:text-lg mt-4">
                        {renderParagraphs(data.clients.text)}
                      </div>
                    )}
                  </div>
                </section>
              )}

            {/* FAQ Section */}
            {data.faq && isNonEmptyArray(data.faq.items) && (
              <section style={styles.dynamicSection}>
                {/* --- MODIFIED: Conditional Title --- */}
                {isNonEmptyArray(data.faq.items) && (
                  <div className="text-center">
                    {renderSectionTitle(
                      data.faq.title || "Frequently Asked Questions"
                    )}
                  </div>
                )}
                <div style={styles.faqContainer}>
                  {data.faq.items.map(
                    (faqItem, index) =>
                      // Render FAQ item only if question exists
                      isNonEmptyString(faqItem.question) && (
                        <div key={index} style={styles.faqItem}>
                          <div
                            style={styles.faqQuestion}
                            onClick={() => toggleFAQ(index)}
                          >
                            <span>{faqItem.question}</span>
                            <span style={styles.faqToggle}>
                              {openFAQs[index] ? (
                                <Icons.Minus size={20} />
                              ) : (
                                <Icons.Plus size={20} />
                              )}
                            </span>
                          </div>
                          {openFAQs[index] &&
                            isNonEmptyString(faqItem.answer) && (
                              <div style={styles.faqAnswer}>
                                {renderParagraphs(faqItem.answer)}
                              </div>
                            )}
                        </div>
                      )
                  )}
                </div>
              </section>
            )}
          </>
        ) : (
          // ==================================================
          // SIMPLE CONTENT FOR NON-DETAILED PAGES
          // ==================================================
          <div style={styles.simpleContent}>
            <h2 className="mb-4 text-2xl sm:text-3xl font-bold text-center">{data.title}</h2>
            <div className="mb-6 text-base sm:text-lg">
              {renderParagraphs(
                data.content ||
                "Detailed information about this service is tailored to specific client needs. Please contact us for more details."
              )}
            </div>

            <div className="text-center mt-8">
              {renderCtaButton("CONTACT US FOR MORE INFORMATION")}
            </div>
          </div>
        )}
      </div>{" "}
      {/* End Main Content Container */}
    </ModernLayout>
  );
}
