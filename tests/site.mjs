import assert from "node:assert/strict"
import { chromium } from "playwright-core"
import { preview } from "vite"

const server = process.env.SITE_URL ? null : await preview({ preview: { host: "127.0.0.1", port: 0 } })
const baseURL = process.env.SITE_URL || server.resolvedUrls.local[0]
let browser
try {
  browser = await chromium.launch({ channel: "chrome" })
  const page = await browser.newPage({ baseURL })
  const errors = []
  page.on("pageerror", error => errors.push(error))
  page.setDefaultTimeout(10000)
  for (const [path, language] of [["/", "en"], ["/ko.html", "ko"]]) {
    await page.goto(path)
    await page.locator("h1").waitFor()
    assert.equal(await page.locator("html").getAttribute("lang"), language)
    assert.equal(await page.locator('[data-slot="card"]').count(), 6)
    assert.equal(await page.locator(".actions a").first().getAttribute("href"), "/openhealth-web/")
    await page.evaluate(() => Promise.all([...document.images].map(img => img.decode())))
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 })
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width)
    }
    await page.locator("nav a[lang]").click()
    await page.locator("h1").waitFor()
    assert.notEqual(await page.locator("html").getAttribute("lang"), language)
    console.log(language, "passed at five widths")
  }
  assert.deepEqual(errors, [])
} finally {
  await browser?.close()
  await server?.close()
}
