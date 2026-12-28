import { useEffect, useMemo } from "react";
import { ArrowRight, ChevronRight, Home } from "lucide-react";
import { BLOGS } from "./BlogData.js";
import BlogCard from "./BlogCard.jsx";
import {
  BLOGS_LISTING_PATH,
  getBlogListingJsonLd,
  getBlogListingSEO,
  navigateTo,
  setJsonLd,
  updatePageSEO,
} from "./blogUtils.js";
import "./BlogListing.css";

export default function BlogListing() {
  const sortedBlogs = useMemo(
    () =>
      [...BLOGS].sort((a, b) =>
        String(b.date || "").localeCompare(String(a.date || ""))
      ),
    []
  );

  useEffect(() => {
    const firstImg = BLOGS[0]?.featuredImage;
    updatePageSEO(getBlogListingSEO(firstImg));
    setJsonLd("blog-page-schema", getBlogListingJsonLd());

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
        </div>
      </section>

      {/* Blog Grid */}
      <section className="blog-listing__content" aria-label="All blog articles">
        <div className="container">
          <div className="blog-listing__count-row">
            <p className="type-caption blog-listing__count">
              Showing {sortedBlogs.length}{" "}
              {sortedBlogs.length === 1 ? "article" : "articles"}
            </p>
          </div>

          {sortedBlogs.length > 0 ? (
            <div className="blog-listing__grid">
              {sortedBlogs.map((blog) => (
                <BlogCard key={blog.id} blog={blog} headingLevel="h2" />
              ))}
            </div>
          ) : (
            <div className="blog-listing__empty">
              <p className="type-body">No articles published yet.</p>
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
