import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { BLOGS } from './components/blogs/BlogData.js'
import {
  BLOGS_BASE_PATH,
  BLOGS_LISTING_PATH,
  DEFAULT_SEO,
  getBlogDetailJsonLd,
  getBlogDetailSEO,
  getBlogListingJsonLd,
  getBlogListingSEO,
  getBlogNotFoundSEO,
  parseRoute,
} from './components/blogs/blogUtils.js'

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function buildHeadTags(seo, jsonLd = null) {
  const tags = [
    `<title>${escapeHtml(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtml(seo.description)}" />`,
  ]

  if (seo.keywords) {
    tags.push(`<meta name="keywords" content="${escapeHtml(seo.keywords)}" />`)
  }

  tags.push(
    `<meta name="robots" content="${escapeHtml(seo.robots || 'index, follow')}" />`,
    `<link rel="canonical" href="${escapeHtml(seo.canonical)}" />`,
    `<meta property="og:type" content="${escapeHtml(seo.ogType || 'website')}" />`,
    `<meta property="og:title" content="${escapeHtml(seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(seo.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(seo.canonical)}" />`,
    `<meta property="og:image" content="${escapeHtml(seo.ogImage || DEFAULT_SEO.ogImage)}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(seo.ogImage || DEFAULT_SEO.ogImage)}" />`
  )

  if (jsonLd) {
    const safeJson = JSON.stringify(jsonLd).replace(/</g, '\\u003c')
    tags.push(
      `<script id="blog-page-schema" type="application/ld+json">${safeJson}</script>`
    )
  }

  return tags.join('\n  ')
}

export function getPrerenderRoutes() {
  const blogDetailRoutes = BLOGS.map(
    (blog) => `${BLOGS_BASE_PATH}/${blog.slug}/`
  )

  return [
    '/',
    BLOGS_LISTING_PATH,
    `${BLOGS_BASE_PATH}/`,
    ...blogDetailRoutes,
  ]
}

export function render(url) {
  const route = parseRoute(url)
  let seo = DEFAULT_SEO
  let jsonLd = null

  if (route.view === 'listing') {
    seo = getBlogListingSEO(BLOGS[0]?.featuredImage)
    jsonLd = getBlogListingJsonLd()
  } else if (route.view === 'detail') {
    const blog = BLOGS.find((b) => b.slug === route.slug)
    if (blog) {
      seo = getBlogDetailSEO(blog)
      jsonLd = getBlogDetailJsonLd(blog)
    } else {
      seo = getBlogNotFoundSEO()
    }
  } else if (route.view === 'not-found') {
    seo = getBlogNotFoundSEO()
  }

  const html = renderToString(
    <StrictMode>
      <App initialPath={url} />
    </StrictMode>
  )

  return {
    html,
    head: route.view === 'home' ? null : buildHeadTags(seo, jsonLd),
    seo,
  }
}
