

export const SITE_URL = "https://www.nestofficeservices.com";
export const BLOGS_BASE_PATH = "/blog";
export const BLOGS_LISTING_PATH = "/blogs/";

export const DEFAULT_SEO = {
  title:
    "Office Setup & Maintenance Services in Andheri | Complete Office Solutions",
  description:
    "Set up a better workplace with professional office setup services in Andheri. Explore reliable office maintenance solutions for a well-managed workspace.",
  keywords:
    "Office Setup Services in Andheri, Office Maintenance Services in Andheri, Office Setup Company in Andheri, Office Renovation Services in Mumbai, Office Interior Fit-Out Services in Mumbai",
  canonical: `${SITE_URL}/`,
  ogType: "website",
  ogImage: `${SITE_URL}/logo.png`,
  robots: "index, follow",
};


export function formatBlogDate(dateStr) {
  if (!dateStr) return "";
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}



export function parseRoute(pathname = "/") {
  const clean = pathname.replace(/\/+$/, "") || "/";

  if (clean === "/") {
    return { view: "home", slug: null };
  }

  if (clean === BLOGS_BASE_PATH || clean === "/blogs") {
    return { view: "listing", slug: null };
  }

  if (clean.startsWith(`${BLOGS_BASE_PATH}/`)) {
    const rest = clean.slice(`${BLOGS_BASE_PATH}/`.length);
    if (rest && !rest.includes("/")) {
      return { view: "detail", slug: decodeURIComponent(rest) };
    }
    return { view: "not-found", slug: rest };
  }

  if (clean.startsWith("/blogs/")) {
    const rest = clean.slice("/blogs/".length);
    if (rest && !rest.includes("/")) {
      return { view: "detail", slug: decodeURIComponent(rest) };
    }
    return { view: "not-found", slug: rest };
  }

  return { view: "home", slug: null };
}


export function navigateTo(path) {
  if (typeof window === "undefined") return;

  const [rawPath, hashPart] = path.split("#");
  const targetPath = rawPath || "/";
  const currentPath = window.location.pathname;
  const fullTarget = hashPart ? `${targetPath}#${hashPart}` : targetPath;

  if (currentPath !== targetPath || window.location.hash !== (hashPart ? `#${hashPart}` : "")) {
    window.history.pushState({}, "", fullTarget);
    window.dispatchEvent(
      new CustomEvent("nest:navigate", {
        detail: { path: targetPath, hash: hashPart || "" },
      })
    );
  } else if (hashPart) {
    scrollToHash(`#${hashPart}`);
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}


export function scrollToHash(hash, attempt = 0) {
  if (typeof window === "undefined" || !hash) return;
  const target = document.querySelector(hash);
  if (target) {
    const headerH = document.querySelector(".header")?.offsetHeight || 80;
    const top = target.getBoundingClientRect().top + window.scrollY - headerH;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  } else if (attempt < 8) {
    window.setTimeout(() => scrollToHash(hash, attempt + 1), 60);
  }
}


function setMetaTag(attrName, attrValue, content) {
  if (typeof document === "undefined") return;
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}


function setCanonicalUrl(href) {
  if (typeof document === "undefined") return;
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}


export function updatePageSEO({
  title = DEFAULT_SEO.title,
  description = DEFAULT_SEO.description,
  keywords = DEFAULT_SEO.keywords,
  canonical = DEFAULT_SEO.canonical,
  ogType = DEFAULT_SEO.ogType,
  ogImage = DEFAULT_SEO.ogImage,
  robots = DEFAULT_SEO.robots,
} = {}) {
  if (typeof document === "undefined") return;

  document.title = title;
  setMetaTag("name", "description", description);
  if (keywords) {
    setMetaTag("name", "keywords", keywords);
  }
  setMetaTag("name", "robots", robots);
  setCanonicalUrl(canonical);

  setMetaTag("property", "og:type", ogType);
  setMetaTag("property", "og:title", title);
  setMetaTag("property", "og:description", description);
  setMetaTag("property", "og:url", canonical);
  setMetaTag("property", "og:image", ogImage);

  setMetaTag("name", "twitter:card", "summary_large_image");
  setMetaTag("name", "twitter:title", title);
  setMetaTag("name", "twitter:description", description);
  setMetaTag("name", "twitter:image", ogImage);
}


export function setJsonLd(id, data) {
  if (typeof document === "undefined") return;
  const existing = document.getElementById(id);
  if (!data) {
    if (existing) existing.remove();
    return;
  }
  const script = existing || document.createElement("script");
  script.id = id;
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(data);
  if (!existing) document.head.appendChild(script);
}
