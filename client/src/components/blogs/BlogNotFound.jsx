import { useEffect } from "react";
import { ArrowLeft, FileQuestion, Home } from "lucide-react";
import {
  BLOGS_LISTING_PATH,
  SITE_URL,
  navigateTo,
  setJsonLd,
  updatePageSEO,
} from "./blogUtils.js";
import "./BlogNotFound.css";

export default function BlogNotFound({ slug }) {
  useEffect(() => {
    updatePageSEO({
      title: "Article Not Found | NestOffice Services",
      description:
        "The requested blog article could not be found. Browse all office setup and maintenance guides from NestOffice Services.",
      canonical: `${SITE_URL}${BLOGS_LISTING_PATH}`,
      ogType: "website",
      robots: "noindex, follow",
    });

    setJsonLd("blog-page-schema", null);
  }, [slug]);

  const handleLink = (path) => (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigateTo(path);
  };

  return (
    <section className="blog-notfound" aria-labelledby="blog-notfound-title">
      <div className="container">
        <div className="blog-notfound__card">
          <div className="blog-notfound__icon" aria-hidden="true">
            <FileQuestion size={28} />
          </div>
          <span className="type-overline">404 — Article Not Found</span>
          <h1 id="blog-notfound-title" className="type-headline blog-notfound__title">
            We couldn&apos;t find that blog article
          </h1>
          <p className="type-body blog-notfound__desc">
            The link may be outdated or the article address may have changed.
            {slug ? (
              <>
                {" "}
                Requested slug: <code className="blog-notfound__slug">{slug}</code>
              </>
            ) : null}
          </p>
          <div className="blog-notfound__actions">
            <a
              href={BLOGS_LISTING_PATH}
              onClick={handleLink(BLOGS_LISTING_PATH)}
              className="btn btn--primary"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Browse All Blogs</span>
            </a>
            <a href="/" onClick={handleLink("/")} className="btn btn--secondary">
              <Home size={16} aria-hidden="true" />
              <span>Back to Home</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
