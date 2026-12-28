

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


const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function formatBlogDate(dateStr) {
  if (!dateStr) return "";
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateStr).trim());
  if (match) {
    const year = Number(match[1]);
    const month = Number(match[2]) - 1;
    const day = Number(match[3]);
    if (month >= 0 && month < 12 && day >= 1 && day <= 31) {
      return `${day} ${SHORT_MONTHS[month]} ${year}`;
    }
  }
  const parsed = new Date(`${dateStr}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return `${parsed.getUTCDate()} ${SHORT_MONTHS[parsed.getUTCMonth()]} ${parsed.getUTCFullYear()}`;
}

export function getBlogListingSEO(firstBlogImage) {
  const ogImage = firstBlogImage
    ? firstBlogImage.startsWith("http")
      ? firstBlogImage
      : `${SITE_URL}${firstBlogImage}`
    : `${SITE_URL}/logo.png`;

  return {
    title: "Our Blogs | NestOffice Services",
    description:
      "Explore office setup and maintenance articles from NestOffice Services for businesses in Andheri and Mumbai.",
    keywords: DEFAULT_SEO.keywords,
    canonical: `${SITE_URL}${BLOGS_LISTING_PATH}`,
    ogType: "website",
    ogImage,
    robots: "index, follow",
  };
}

export function getBlogListingJsonLd() {
  return {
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
  };
}

export function getBlogDetailSEO(blog) {
  const canonicalUrl = `${SITE_URL}${BLOGS_BASE_PATH}/${blog.slug}/`;
  const absoluteImage = blog.featuredImage.startsWith("http")
    ? blog.featuredImage
    : `${SITE_URL}${blog.featuredImage}`;

  const keywordsList = [blog.focusKeyword, ...(blog.tags || [])]
    .filter(Boolean)
    .join(", ");

  return {
    title: blog.metaTitle || `${blog.title} | Nest Office Services`,
    description: blog.metaDescription || blog.excerpt,
    keywords: keywordsList || undefined,
    canonical: canonicalUrl,
    ogType: "article",
    ogImage: absoluteImage,
    robots: "index, follow",
  };
}

export function getBlogDetailJsonLd(blog) {
  const canonicalUrl = `${SITE_URL}${BLOGS_BASE_PATH}/${blog.slug}/`;
  const absoluteImage = blog.featuredImage.startsWith("http")
    ? blog.featuredImage
    : `${SITE_URL}${blog.featuredImage}`;
  const keywordsList = [blog.focusKeyword, ...(blog.tags || [])]
    .filter(Boolean)
    .join(", ");

  const graph = [
    {
      "@type": "BlogPosting",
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

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function getBlogNotFoundSEO() {
  return {
    title: "Article Not Found | NestOffice Services",
    description:
      "The requested blog article could not be found. Browse all office setup and maintenance guides from NestOffice Services.",
    canonical: `${SITE_URL}${BLOGS_LISTING_PATH}`,
    ogType: "website",
    ogImage: `${SITE_URL}/logo.png`,
    robots: "noindex, follow",
  };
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
