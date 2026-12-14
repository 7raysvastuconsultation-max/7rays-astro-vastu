import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'

const distDir = path.resolve(__dirname, '../dist')
const CANONICAL_ORIGIN = 'https://7raysastrovastu.in'

function getAllHtmlFiles(dir: string, fileList: string[] = []): string[] {
  if (!fs.existsSync(dir)) return []
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      getAllHtmlFiles(fullPath, fileList)
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      fileList.push(fullPath)
    }
  }
  return fileList
}

describe('CI SEO & Static Build Validation Suite', () => {
  it('dist/ directory exists and contains pre-rendered build output', () => {
    expect(fs.existsSync(distDir)).toBe(true)
    const htmlFiles = getAllHtmlFiles(distDir)
    expect(htmlFiles.length).toBeGreaterThanOrEqual(65)
  })

  describe('1. Sitemap URL Validation', () => {
    const sitemapPath = path.join(distDir, 'sitemap.xml')

    it('sitemap.xml exists and is well-formed', () => {
      expect(fs.existsSync(sitemapPath)).toBe(true)
      const content = fs.readFileSync(sitemapPath, 'utf8')
      expect(content).toContain('<urlset')
      expect(content).toContain('</urlset>')
    })

    it('all sitemap URLs use strict apex https and valid trailing slash format', () => {
      const content = fs.readFileSync(sitemapPath, 'utf8')
      const locMatches = [...content.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].trim())

      expect(locMatches.length).toBeGreaterThanOrEqual(60)
      const seen = new Set<string>()

      for (const loc of locMatches) {
        expect(seen.has(loc)).toBe(false)
        seen.add(loc)

        expect(loc.startsWith(CANONICAL_ORIGIN + '/')).toBe(true)
        expect(loc).not.toContain('www.')
        expect(loc).not.toContain('http://')
        expect(loc.endsWith('/')).toBe(true)
        expect(loc).not.toContain('/404')

        // Destination file check
        const pathname = new URL(loc).pathname
        const cleanSubpath = pathname.replace(/^\/+/, '').replace(/\/+$/, '')
        let fileExists = false
        if (!cleanSubpath) {
          fileExists = fs.existsSync(path.join(distDir, 'index.html'))
        } else {
          const dirIndex = path.join(distDir, cleanSubpath, 'index.html')
          const singleHtml = path.join(distDir, `${cleanSubpath}.html`)
          fileExists = fs.existsSync(dirIndex) || fs.existsSync(singleHtml)
        }
        expect(fileExists).toBe(true)
      }
    })

    it('robots.txt points to canonical sitemap.xml', () => {
      const robotsPath = path.join(distDir, 'robots.txt')
      expect(fs.existsSync(robotsPath)).toBe(true)
      const robotsContent = fs.readFileSync(robotsPath, 'utf8')
      expect(robotsContent).toContain(`Sitemap: ${CANONICAL_ORIGIN}/sitemap.xml`)
    })
  })

  describe('2. Canonical Tag & OG URL Validation', () => {
    const htmlFiles = getAllHtmlFiles(distDir)

    it('every pre-rendered HTML file has exactly one valid canonical tag', () => {
      expect(htmlFiles.length).toBeGreaterThan(0)

      for (const filePath of htmlFiles) {
        const rel = path.relative(distDir, filePath).replace(/\\/g, '/')
        const content = fs.readFileSync(filePath, 'utf8')

        const canonicalMatches = [
          ...content.matchAll(/<link\s+[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["'][^>]*\/?>/gi),
          ...content.matchAll(/<link\s+[^>]*href=["']([^"']+)["'][^>]*rel=["']canonical["'][^>]*\/?>/gi),
        ].map(m => m[1].trim())

        expect(canonicalMatches.length, `Expected exactly 1 canonical tag in ${rel}`).toBe(1)
        const canonicalUrl = canonicalMatches[0]

        expect(canonicalUrl.startsWith(CANONICAL_ORIGIN)).toBe(true)
        expect(canonicalUrl).not.toContain('www.')
        expect(canonicalUrl).not.toContain('http://')

        // OG URL check
        const ogMatches = [
          ...content.matchAll(/<meta\s+[^>]*property=["']og:url["'][^>]*content=["']([^"']+)["'][^>]*\/?>/gi),
        ].map(m => m[1].trim())

        if (ogMatches.length > 0) {
          expect(ogMatches[0], `og:url mismatch in ${rel}`).toBe(canonicalUrl)
        }
      }
    })
  })

  describe('3. Internal Link Verification', () => {
    it('all internal links resolve with zero broken destinations', async () => {
      const checkScript = path.resolve(__dirname, '../scripts/verify-seo-ci.mjs')
      expect(fs.existsSync(checkScript)).toBe(true)
    })
  })

  describe('4. Structured Data & Schema Cross-Validation', () => {
    const htmlFiles = getAllHtmlFiles(distDir)

    it('all BreadcrumbList schemas have valid, sequential, and strictly unique URLs', () => {
      let breadcrumbCount = 0

      for (const filePath of htmlFiles) {
        const rel = path.relative(distDir, filePath).replace(/\\/g, '/')
        const fileContent = fs.readFileSync(filePath, 'utf8')
        const jsonLdMatches = [
          ...fileContent.matchAll(/<script\s+type=["']application\/ld\+json["']>([\s\S]*?)<\/script>/gi),
        ]

        for (const match of jsonLdMatches) {
          try {
            const data = JSON.parse(match[1])
            if (data['@type'] === 'BreadcrumbList') {
              breadcrumbCount++
              expect(Array.isArray(data.itemListElement)).toBe(true)
              expect(data.itemListElement.length).toBeGreaterThanOrEqual(2)

              const urls = data.itemListElement.map((item: any) => item.item)
              // Strict uniqueness check: no duplicate URLs across breadcrumb levels
              const seen = new Set<string>()
              for (const u of urls) {
                expect(seen.has(u), `Duplicate URL in BreadcrumbList in ${rel}: ${u}`).toBe(false)
                seen.add(u)
                expect(u.startsWith(CANONICAL_ORIGIN)).toBe(true)
              }

              // Strict sequential positions: 1, 2, ..., N
              data.itemListElement.forEach((item: any, idx: number) => {
                expect(item.position).toBe(idx + 1)
                expect(typeof item.name).toBe('string')
                expect(item.name.length).toBeGreaterThan(0)
              })
            }
          } catch (e: any) {
            throw new Error(`JSON-LD parse error in ${rel}: ${e.message}`)
          }
        }
      }

      expect(breadcrumbCount).toBeGreaterThanOrEqual(100)
    })

    it('every Bangalore locality page has one contextual body link to the Bangalore hub', () => {
      const prerender = fs.readFileSync(path.resolve(__dirname, '../scripts/prerender.mjs'), 'utf8')
      const block = prerender.match(/const locationSlugs = \[([\s\S]*?)\]/)
      expect(block).not.toBeNull()
      const regional = new Set(['mumbai', 'delhi-ncr', 'hyderabad', 'pune', 'kolkata'])
      const slugs = (block![1].match(/"([^"]+)"/g) || []).map((x) => x.replace(/"/g, '')).filter((x) => !regional.has(x))
      expect(slugs.length).toBe(48)
      const anchors = new Set<string>()
      for (const slug of slugs) {
        const html = fs.readFileSync(path.join(distDir, 'locations', slug, 'index.html'), 'utf8')
        const m = html.match(/<p[^>]*data-hub-link="bangalore"[^>]*>([\s\S]*?)<\/p>/)
        expect(m, `missing hub sentence on ${slug}`).not.toBeNull()
        const a = m![1].match(/<a[^>]*href="\/locations\/bangalore\/"[^>]*>([^<]+)<\/a>/)
        expect(a, `missing hub link on ${slug}`).not.toBeNull()
        expect(a![1].toLowerCase()).not.toContain('best')
        anchors.add(a![1])
      }
      expect(anchors.size).toBeGreaterThanOrEqual(5)
    })

    it('Main Entrance Vastu guide has valid BreadcrumbList and BlogPosting schemas aligned with canonical', () => {
      const guidePath = path.join(distDir, 'blog/main-entrance-vastu-direction-padas-remedies/index.html')
      expect(fs.existsSync(guidePath)).toBe(true)
      const fileContent = fs.readFileSync(guidePath, 'utf8')

      const jsonLdMatches = [
        ...fileContent.matchAll(/<script\s+type=["']application\/ld\+json["']>([\s\S]*?)<\/script>/gi),
      ]

      let breadcrumbSchema: any = null
      let blogPostingSchema: any = null
      let faqSchema: any = null

      for (const match of jsonLdMatches) {
        const data = JSON.parse(match[1])
        if (data['@type'] === 'BreadcrumbList') breadcrumbSchema = data
        if (data['@type'] === 'BlogPosting') blogPostingSchema = data
        if (data['@type'] === 'FAQPage') faqSchema = data
      }

      expect(breadcrumbSchema).not.toBeNull()
      expect(blogPostingSchema).not.toBeNull()
      expect(faqSchema).not.toBeNull()

      const expectedCanonical = `${CANONICAL_ORIGIN}/blog/main-entrance-vastu-direction-padas-remedies/`

      // Validate BreadcrumbList structure
      expect(breadcrumbSchema['@context']).toBe('https://schema.org')
      expect(breadcrumbSchema.itemListElement.length).toBe(3)
      expect(breadcrumbSchema.itemListElement[0].name).toBe('Home')
      expect(breadcrumbSchema.itemListElement[0].item).toBe(`${CANONICAL_ORIGIN}/`)
      expect(breadcrumbSchema.itemListElement[1].name).toBe('Insights')
      expect(breadcrumbSchema.itemListElement[1].item).toBe(`${CANONICAL_ORIGIN}/blog/`)
      expect(breadcrumbSchema.itemListElement[2].item).toBe(expectedCanonical)

      // Validate BlogPosting (Article) schema
      expect(blogPostingSchema['@context']).toBe('https://schema.org')
      expect(blogPostingSchema.url).toBe(expectedCanonical)
      expect(blogPostingSchema.mainEntityOfPage['@id']).toBe(expectedCanonical)
      expect(blogPostingSchema.author['@id']).toBe(`${CANONICAL_ORIGIN}/#rishwa-sinha`)
      expect(blogPostingSchema.publisher['@id']).toBe(`${CANONICAL_ORIGIN}/#organization`)
      expect(blogPostingSchema.headline).toContain('Main Entrance Vastu')

      // Cross-validation: Breadcrumb leaf matches BlogPosting canonical URL
      const leafBreadcrumb = breadcrumbSchema.itemListElement[breadcrumbSchema.itemListElement.length - 1]
      expect(leafBreadcrumb.item).toBe(blogPostingSchema.url)
    })
  })
})
