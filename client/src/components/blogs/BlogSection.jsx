import { ArrowRight } from "lucide-react";
import { BLOGS } from "./BlogData.js";
import BlogCard from "./BlogCard.jsx";
import { BLOGS_LISTING_PATH, navigateTo } from "./blogUtils.js";
import "./BlogSection.css";

export default function BlogSection({ limit = 3 }) {
  const featuredBlogs = BLOGS.slice(0, limit);

  const handleViewAll = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigateTo(BLOGS_LISTING_PATH);
  };

  return (
    <section
      id="blogs"
      className="blog-section section"
      aria-labelledby="blogs-section-title"
    >
      <div className="container">
        <div className="blog-section__header">
          <div className="blog-section__eyebrow-wrap">
            <span className="blog-section__eyebrow">NestOffice Services</span>
          </div>
          <h2 id="blogs-section-title" className="type-headline blog-section__title">
            Our Blogs
          </h2>
          <p className="type-body blog-section__subtitle">
            Actionable articles on office setup, interior fit-outs, HVAC, electrical safety,
            IT networking, and preventive facility maintenance for businesses in Andheri and Mumbai.
          </p>
        </div>

        <div className="blog-section__grid">
          {featuredBlogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} headingLevel="h3" />
          ))}
        </div>

        <div className="blog-section__cta-wrap">
          <a
            href={BLOGS_LISTING_PATH}
            onClick={handleViewAll}
            className="btn btn--primary btn--lg blog-section__cta"
          >
            <span>View All Your Blogs</span>
            <ArrowRight size={16} className="blog-section__cta-arrow" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
