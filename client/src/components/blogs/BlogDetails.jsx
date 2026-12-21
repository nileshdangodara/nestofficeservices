import { Fragment, useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronDown,
  ChevronRight,
  Home,
  List,
  User,
} from "lucide-react";
import { getBlogBySlug, getRelatedBlogs } from "./BlogData.js";
import BlogCard from "./BlogCard.jsx";
import BlogEnquiryForm from "./BlogEnquiryForm.jsx";
import BlogNotFound from "./BlogNotFound.jsx";
import {
  BLOGS_BASE_PATH,
  BLOGS_LISTING_PATH,
  SITE_URL,
  formatBlogDate,
  navigateTo,
  setJsonLd,
  updatePageSEO,
} from "./blogUtils.js";
import "./BlogDetails.css";


function renderInlineText(text) {
  if (!text || !text.includes("](")) return text;

  const pattern = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;
  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(
        <Fragment key={`txt-${lastIndex}`}>
          {text.slice(lastIndex, match.index)}
        </Fragment>
      );
    }

    const label = match[1];
    const url = match[2];
    const isInternalHome = url === `${SITE_URL}/` || url === SITE_URL;

    parts.push(
      <a
        key={`lnk-${match.index}`}
        href={isInternalHome ? "/" : url}
        className="blog-detail__inline-link"
        onClick={
          isInternalHome
            ? (e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
                  return;
                }
                e.preventDefault();
                navigateTo("/");
              }
            : undefined
        }
        {...(!isInternalHome ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {label}
      </a>
    );

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(
      <Fragment key={`txt-${lastIndex}`}>{text.slice(lastIndex)}</Fragment>
    );
  }

  return parts;
}

function renderBlock(block, idx) {
  if (block.type === "heading") {
    if (block.level === 2) {
      return (
        <h2 key={block.id || idx} id={block.id} className="blog-detail__h2">
          {block.text}
        </h2>
      );
    }
    if (block.level === 3) {
      return (
        <h3 key={block.id || idx} id={block.id} className="blog-detail__h3">
          {block.text}
        </h3>
      );
    }
    if (block.level === 4) {
      return (
        <h4 key={block.id || idx} id={block.id} className="blog-detail__h4">
          {block.text}
        </h4>
      );
    }
  }

  if (block.type === "list") {
    const ListTag = block.style === "ordered" ? "ol" : "ul";
    return (
      <ListTag
        key={idx}
        className={`blog-detail__list ${
          block.style === "ordered"
            ? "blog-detail__list--ordered"
            : "blog-detail__list--unordered"
        }`}
      >
        {block.items.map((item, itemIdx) => (
          <li key={itemIdx} className="blog-detail__list-item">
            {renderInlineText(item)}
          </li>
        ))}
      </ListTag>
    );
  }

  if (block.type === "table") {
    return (
      <div
        key={idx}
        className="blog-detail__table-wrap"
        role="region"
        aria-label={block.caption || "Article comparison table"}
        tabIndex={0}
      >
        <table className="blog-detail__table">
          <thead>
            <tr>
              {block.headers.map((header, hIdx) => (
                <th key={hIdx} scope="col">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, rIdx) => (
              <tr key={rIdx}>
                {row.map((cell, cIdx) => (
                  <td key={cIdx}>{renderInlineText(cell)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (block.type === "callout") {
    return (
      <aside key={idx} className="blog-detail__callout" aria-label={block.title || "Note"}>
        {block.title && (
          <span className="blog-detail__callout-title">{block.title}</span>
        )}
        <p className="blog-detail__callout-text">{renderInlineText(block.text)}</p>
      </aside>
    );
  }

  return (
    <p key={idx} className="blog-detail__paragraph">
      {renderInlineText(block.text)}
    </p>
  );
}

export default function BlogDetails({ slug }) {
  const blog = useMemo(() => getBlogBySlug(slug), [slug]);
  const relatedBlogs = useMemo(() => getRelatedBlogs(blog, 3), [blog]);

  const tocItems = useMemo(() => {
    if (!blog) return [];
    return (blog.content || []).filter(
      (block) => block.type === "heading" && block.level === 2 && block.id
    );
  }, [blog]);

  const [tocOpen, setTocOpen] = useState(false);
  const [activeHeadingId, setActiveHeadingId] = useState("");

  useEffect(() => {
    if (tocItems.length === 0) return;

    const onScroll = () => {
      const headerH = document.querySelector(".header")?.offsetHeight || 88;
      const scrollMarker = window.scrollY + headerH + 60;
      let current = "";

      for (const item of tocItems) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollMarker) {
          current = item.id;
        }
      }
      setActiveHeadingId(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [tocItems]);


  useEffect(() => {
    if (!blog) return;

    const canonicalUrl = `${SITE_URL}${BLOGS_BASE_PATH}/${blog.slug}/`;
    const absoluteImage = blog.featuredImage.startsWith("http")
      ? blog.featuredImage
      : `${SITE_URL}${blog.featuredImage}`;

    const keywordsList = [blog.focusKeyword, ...(blog.tags || [])]
      .filter(Boolean)
      .join(", ");

    updatePageSEO({
      title: blog.metaTitle || `${blog.title} | Nest Office Services`,
      description: blog.metaDescription || blog.excerpt,
      keywords: keywordsList || undefined,
      canonical: canonicalUrl,
      ogType: "article",
      ogImage: absoluteImage,
      robots: "index, follow",
    });

    const graph = [
      {
        "@type": "Article",
        "@id": `${canonicalUrl}#article`,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": canonicalUrl,
        },
        headline: blog.title,
        description: blog.metaDescription || blog.excerpt,
        image: [absoluteImage],
        ...(blog.date ? { datePublished: blog.date, dateModified: blog.date } : {}),
        articleSection: blog.category,
        ...(keywordsList ? { keywords: keywordsList } : {}),
        author: {
          "@type": "Organization",
          name: blog.author || "Nest Office Services",
          url: `${SITE_URL}/`,
        },
        publisher: {
          "@type": "Organization",
          name: "Nest Office Services",
          url: `${SITE_URL}/`,
          logo: {
            "@type": "ImageObject",
            url: `${SITE_URL}/logo.png`,
          },
        },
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
          {
            "@type": "ListItem",
            position: 3,
            name: blog.title,
            item: canonicalUrl,
          },
        ],
      },
    ];

    if (Array.isArray(blog.faqs) && blog.faqs.length > 0) {
      graph.push({
        "@type": "FAQPage",
        mainEntity: blog.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      });
    }

    setJsonLd("blog-page-schema", {
      "@context": "https://schema.org",
      "@graph": graph,
    });

    return () => {
      setJsonLd("blog-page-schema", null);
    };
  }, [blog]);

  if (!blog) {
    return <BlogNotFound slug={slug} />;
  }

  const handleLink = (path) => (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigateTo(path);
  };

  const handleTocClick = (id) => (e) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;
    const headerH = document.querySelector(".header")?.offsetHeight || 88;
    const top = target.getBoundingClientRect().top + window.scrollY - headerH - 18;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    setActiveHeadingId(id);
  };

  return (
    <article className="blog-detail">
      <div className="container">
        {/* Top Breadcrumb Navigation */}
        <nav className="blog-detail__breadcrumb" aria-label="Breadcrumb">
          <a href="/" onClick={handleLink("/")} className="blog-detail__crumb">
            <Home size={14} aria-hidden="true" />
            <span>Home</span>
          </a>
          <ChevronRight size={14} className="blog-detail__crumb-sep" aria-hidden="true" />
          <a
            href={BLOGS_LISTING_PATH}
            onClick={handleLink(BLOGS_LISTING_PATH)}
            className="blog-detail__crumb"
          >
            Blogs
          </a>
          <ChevronRight size={14} className="blog-detail__crumb-sep" aria-hidden="true" />
          <span
            className="blog-detail__crumb blog-detail__crumb--current"
            aria-current="page"
          >
            {blog.title}
          </span>
        </nav>

        {/* Two-Column Layout: Left 68-70% Article | Right 30-32% Sticky Enquiry Form */}
        <div className="blog-detail__layout">
          {/* LEFT COLUMN */}
          <div className="blog-detail__left">
            {/* 1. Featured Banner Image */}
            <figure className="blog-detail__figure">
              <img
                src={blog.featuredImage}
                alt={blog.imageAlt || blog.title}
                className="blog-detail__hero-img"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
            </figure>

            {/* 2. H1 Heading Immediately Below the Image */}
            <h1 className="blog-detail__title">{blog.title}</h1>

            {/* 3. Publication Date and Author */}
            <div className="blog-detail__meta">
              {blog.date && (
                <time dateTime={blog.date} className="blog-detail__meta-item">
                  <Calendar size={14} aria-hidden="true" />
                  <span>{formatBlogDate(blog.date)}</span>
                </time>
              )}
              {blog.author && (
                <span className="blog-detail__meta-item">
                  <User size={14} aria-hidden="true" />
                  <span>{blog.author}</span>
                </span>
              )}
            </div>

            {/* Table of Contents (H2 Headings) */}
            {tocItems.length > 0 && (
              <div
                className={`blog-detail__toc-box ${
                  tocOpen ? "blog-detail__toc-box--open" : ""
                }`}
              >
                <button
                  type="button"
                  className="blog-detail__toc-toggle"
                  aria-expanded={tocOpen}
                  onClick={() => setTocOpen((v) => !v)}
                >
                  <span className="blog-detail__toc-heading">
                    <List size={15} aria-hidden="true" />
                    <span>Table of Contents</span>
                  </span>
                  <ChevronDown
                    size={16}
                    className={`blog-detail__toc-chevron ${
                      tocOpen ? "blog-detail__toc-chevron--open" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {tocOpen && (
                  <nav aria-label="Article table of contents" className="blog-detail__toc-list-wrap">
                    <ol className="blog-detail__toc-list">
                      {tocItems.map((item) => (
                        <li key={item.id}>
                          <a
                            href={`#${item.id}`}
                            onClick={handleTocClick(item.id)}
                            className={`blog-detail__toc-link ${
                              activeHeadingId === item.id
                                ? "blog-detail__toc-link--active"
                                : ""
                            }`}
                          >
                            {item.text}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                )}
              </div>
            )}

            {/* 4. Complete Article Content (H2, H3, H4, tables, lists, FAQs) */}
            <div className="blog-detail__prose">
              {blog.content.map((block, idx) => renderBlock(block, idx))}
            </div>

            {/* Supplied Tags / Secondary Keywords */}
            {Array.isArray(blog.tags) && blog.tags.length > 0 && (
              <div className="blog-detail__tags" aria-label="Article tags">
                <span className="blog-detail__tags-label">Tags:</span>
                <div className="blog-detail__tags-list">
                  {blog.tags.map((tag) => (
                    <span key={tag} className="blog-detail__tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Back to All Blogs Link */}
            <div className="blog-detail__back-row">
              <a
                href={BLOGS_LISTING_PATH}
                onClick={handleLink(BLOGS_LISTING_PATH)}
                className="blog-detail__back-link"
              >
                <ArrowLeft size={16} aria-hidden="true" />
                <span>Back to All Blogs</span>
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN: Sticky Homepage-Style Enquiry Form */}
          <aside className="blog-detail__right" aria-label="Enquiry form">
            <div className="blog-detail__sticky-form">
              <BlogEnquiryForm defaultService="hvac" />
            </div>
          </aside>
        </div>
      </div>

      {/* Related Blogs — rendered ONLY when genuine additional articles exist */}
      {relatedBlogs.length > 0 && (
        <section
          className="blog-detail__related"
          aria-labelledby="related-blogs-title"
        >
          <div className="container">
            <div className="blog-detail__related-header">
              <div>
                <div className="blog-detail__eyebrow-wrap">
                  <span className="blog-detail__eyebrow">Keep Reading</span>
                </div>
                <h2 id="related-blogs-title" className="type-headline blog-detail__related-title">
                  Related Articles
                </h2>
              </div>
              <a
                href={BLOGS_LISTING_PATH}
                onClick={handleLink(BLOGS_LISTING_PATH)}
                className="blog-detail__related-all"
              >
                <span>View all blogs</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>

            <div className="blog-detail__related-grid">
              {relatedBlogs.map((item) => (
                <BlogCard key={item.id} blog={item} headingLevel="h3" />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
