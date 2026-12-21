import { ArrowUpRight, Calendar } from "lucide-react";
import { BLOGS_BASE_PATH, formatBlogDate, navigateTo } from "./blogUtils.js";
import "./BlogCard.css";

export default function BlogCard({ blog, headingLevel = "h3" }) {
  const href = `${BLOGS_BASE_PATH}/${blog.slug}/`;
  const TitleTag = headingLevel;

  const handleNavigate = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigateTo(href);
  };

  return (
    <article className="blog-card">
      <a
        href={href}
        onClick={handleNavigate}
        className="blog-card__media-link"
        aria-label={`Read article: ${blog.title}`}
      >
        <div className="blog-card__media">
          <img
            src={blog.featuredImage}
            alt={blog.imageAlt || blog.title}
            className="blog-card__img"
            loading="lazy"
            decoding="async"
          />
          <span className="blog-card__category">{blog.category}</span>
        </div>
      </a>

      <div className="blog-card__body">
        {blog.date && (
          <div className="blog-card__meta">
            <time dateTime={blog.date} className="blog-card__date">
              <Calendar size={13} aria-hidden="true" />
              <span>{formatBlogDate(blog.date)}</span>
            </time>
            {blog.readTime && (
              <>
                <span className="blog-card__meta-dot" aria-hidden="true">
                  ·
                </span>
                <span className="blog-card__read-time">{blog.readTime}</span>
              </>
            )}
          </div>
        )}

        <TitleTag className="blog-card__title">
          <a href={href} onClick={handleNavigate} className="blog-card__title-link">
            {blog.title}
          </a>
        </TitleTag>

        <p className="blog-card__excerpt">{blog.excerpt}</p>

        <div className="blog-card__footer">
          <a
            href={href}
            onClick={handleNavigate}
            className="blog-card__read-more"
            aria-label={`Read more about ${blog.title}`}
          >
            <span>Read More</span>
            <ArrowUpRight size={15} className="blog-card__arrow" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
