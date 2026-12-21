import { useEffect, useMemo, useState } from "react";
import { ArrowRight, ChevronRight, Home } from "lucide-react";
import { BLOGS, BLOG_CATEGORIES } from "./BlogData.js";
import BlogCard from "./BlogCard.jsx";
import {
  BLOGS_LISTING_PATH,
  SITE_URL,
  navigateTo,
  setJsonLd,
  updatePageSEO,
} from "./blogUtils.js";
import "./BlogListing.css";

export default function BlogListing() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredBlogs = useMemo(() => {
    if (selectedCategory === "All") return BLOGS;
    return BLOGS.filter((blog) => blog.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    const firstImg = BLOGS[0]?.featuredImage;
    const ogImage = firstImg
      ? firstImg.startsWith("http")
        ? firstImg
        : `${SITE_URL}${firstImg}`
      : `${SITE_URL}/logo.png`;

    updatePageSEO({
      title: "Our Blogs | NestOffice Services",
      description:
        "Explore office setup and maintenance articles from NestOffice Services for businesses in Andheri and Mumbai.",
      canonical: `${SITE_URL}${BLOGS_LISTING_PATH}`,
      ogType: "website",
      ogImage,
      robots: "index, follow",
    });

    setJsonLd("blog-page-schema", {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CollectionPage",
          "@id": `${SITE_URL}${BLOGS_LISTING_PATH}#webpage`,
          url: `${SITE_URL}${BLOGS_LISTING_PATH}`,
          name: "Our Blogs | NestOffice Services",
          description:
            "Explore office setup and maintenance articles from NestOffice Services for businesses in Andheri and Mumbai.",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          inLanguage: "en-IN",
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: `${SITE_URL}/`,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Blogs",
              item: `${SITE_URL}${BLOGS_LISTING_PATH}`,
            },
          ],
        },
      ],
    });

    return () => {
      setJsonLd("blog-page-schema", null);
    };
  }, []);

  const handleLink = (path) => (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigateTo(path);
  };

  return (
    <div className="blog-listing">
      {/* Page Hero */}
      <section className="blog-listing__hero">
        <div className="container">
          <nav className="blog-listing__breadcrumb" aria-label="Breadcrumb">
            <a href="/" onClick={handleLink("/")} className="blog-listing__crumb">
              <Home size={14} aria-hidden="true" />
              <span>Home</span>
            </a>
            <ChevronRight size={14} className="blog-listing__crumb-sep" aria-hidden="true" />
            <span className="blog-listing__crumb blog-listing__crumb--current" aria-current="page">
              Blogs
            </span>
          </nav>

          <div className="blog-listing__header">
            <h1 className="type-display blog-listing__title">Our Blogs</h1>
          </div>

          {/* Category Filter Chips (shown only when multiple categories exist) */}
          {BLOG_CATEGORIES.length > 2 && (
            <div className="blog-listing__filters" role="group" aria-label="Filter blogs by category">
              {BLOG_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    className={`chip blog-listing__chip ${isActive ? "chip--active" : ""}`}
                    aria-pressed={isActive}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Blog Grid */}
      <section className="blog-listing__content" aria-label="All blog articles">
        <div className="container">
          <div className="blog-listing__count-row">
            <p className="type-caption blog-listing__count">
              Showing {filteredBlogs.length}{" "}
              {filteredBlogs.length === 1 ? "article" : "articles"}
              {selectedCategory !== "All" ? ` in ${selectedCategory}` : ""}
            </p>
          </div>

          {filteredBlogs.length > 0 ? (
            <div className="blog-listing__grid">
              {filteredBlogs.map((blog) => (
                <BlogCard key={blog.id} blog={blog} headingLevel="h2" />
              ))}
            </div>
          ) : (
            <div className="blog-listing__empty">
              <p className="type-body">No articles found in this category yet.</p>
              <button
                type="button"
                className="btn btn--secondary"
                onClick={() => setSelectedCategory("All")}
              >
                Show All Articles
              </button>
            </div>
          )}

          {/* Subtle Contact CTA Strip */}
          <div className="blog-listing__cta-card">
            <div className="blog-listing__cta-copy">
              <span className="type-overline">Need Office Support?</span>
              <h2 className="type-subhead blog-listing__cta-title">
                Planning an office setup, renovation, or maintenance schedule in Andheri?
              </h2>
              <p className="type-body-small blog-listing__cta-desc">
                Share your requirements with NestOffice Services and discuss your workspace
                needs through one coordinated point of contact.
              </p>
            </div>
            <a
              href="/#contact"
              onClick={handleLink("/#contact")}
              className="btn btn--blue btn--lg blog-listing__cta-btn"
            >
              <span>Request a Quotation</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
