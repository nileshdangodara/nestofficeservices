import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const clientRoot = path.resolve(__dirname, '..')
const distDir = path.join(clientRoot, 'dist')
const serverEntryPath = path.join(distDir, 'server', 'entry-server.js')
const templatePath = path.join(distDir, 'index.html')

function replaceHeadSeoTags(template, newHeadTags) {
  let out = template

  // Remove default homepage SEO tags so route-specific tags never duplicate
  out = out.replace(/<title>[\s\S]*?<\/title>\s*/i, '')
  out = out.replace(/<meta\s+name="description"[^>]*>\s*/i, '')
  out = out.replace(/<meta\s+name="keywords"[^>]*>\s*/i, '')
  out = out.replace(/<meta\s+name="robots"[^>]*>\s*/i, '')
  out = out.replace(/<link\s+rel="canonical"[^>]*>\s*/i, '')
  out = out.replace(/<meta\s+property="og:[^"]*"[^>]*>\s*/gi, '')
  out = out.replace(/<meta\s+name="twitter:[^"]*"[^>]*>\s*/gi, '')
  out = out.replace(/<!--\s*SEO Metadata\s*-->\s*/i, '')
  out = out.replace(/<!--\s*Canonical URL\s*-->\s*/i, '')
  out = out.replace(/<!--\s*Open Graph Metadata\s*-->\s*/i, '')

  // Insert route-specific SEO tags right before </head>
  out = out.replace('</head>', `  ${newHeadTags}\n</head>`)
  return out
}

async function run() {
  const template = await fs.readFile(templatePath, 'utf-8')
  const { render, getPrerenderRoutes } = await import(
    pathToFileURL(serverEntryPath).href
  )

  const routes = getPrerenderRoutes()
  console.log(`[prerender] Found ${routes.length} routes to pre-render:`)

  for (const route of routes) {
    const { html, head } = render(route)
    let pageHtml = template.replace(
      '<div id="root"><!--app-html--></div>',
      `<div id="root">${html}</div>`
    )

    // Fallback in case placeholder comment was stripped by minification
    if (pageHtml === template) {
      pageHtml = template.replace(
        '<div id="root"></div>',
        `<div id="root">${html}</div>`
      )
    }

    if (head) {
      pageHtml = replaceHeadSeoTags(pageHtml, head)
    }

    const relativeOut =
      route === '/'
        ? 'index.html'
        : path.join(route.replace(/^\/+|\/+$/g, ''), 'index.html')
    const outPath = path.join(distDir, relativeOut)

    await fs.mkdir(path.dirname(outPath), { recursive: true })
    await fs.writeFile(outPath, pageHtml, 'utf-8')

    console.log(
      `[prerender] ✓ ${route} -> dist/${relativeOut.replace(/\\/g, '/')} (${Buffer.byteLength(pageHtml, 'utf-8')} bytes)`
    )
  }

  // Remove temporary SSR bundle from dist so only static assets are deployed
  await fs.rm(path.join(distDir, 'server'), { recursive: true, force: true })
  console.log('[prerender] Cleaned up dist/server/')
  console.log('[prerender] Done!')
}

run().catch((err) => {
  console.error('[prerender] Failed:', err)
  process.exit(1)
})
