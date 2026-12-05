import { expect, test } from '@playwright/test'

const apps = [
  { port: 4173, heading: 'HTML, CSS e JavaScript' },
  { port: 5173, heading: 'React com Vite' },
  { port: 3000, heading: 'React com Next.js' },
]

const screens = [
  { name: 'mobile', width: 390, height: 844, columns: 1, mobile: true },
  { name: 'tablet', width: 768, height: 1024, columns: 2, mobile: true },
  { name: 'desktop', width: 1440, height: 900, columns: 2, mobile: false },
]

for (const { port, heading } of apps) {
  for (const { name, width, height, columns, mobile } of screens) {
    test.describe(`${heading} · ${name}`, () => {
      test.use({
        viewport: { width, height },
        isMobile: mobile,
        hasTouch: mobile,
        deviceScaleFactor: 1,
      })

      test('responde via HTTP, adapta o layout e atualiza o contador', async ({ page, browser }, testInfo) => {
        const errors = []
        page.on('pageerror', error => errors.push(error.message))

        const response = await page.goto(`http://127.0.0.1:${port}/`)
        expect(response?.status()).toBe(200)
        await expect(page.getByRole('heading', { name: heading })).toBeVisible()

        const grid = page.getByRole('region', { name: 'Validação' })
        await expect(grid).toHaveCSS('display', 'grid')
        const layout = await grid.evaluate(element => ({
          columns: getComputedStyle(element).gridTemplateColumns.split(' ').length,
          viewport: window.innerWidth,
          content: document.documentElement.scrollWidth,
        }))
        expect(layout).toEqual({ columns, viewport: width, content: width })

        const counter = page.getByRole('button', { name: 'Cliques: 0' })
        await counter.click()
        await expect(page.getByRole('button', { name: 'Cliques: 1' })).toBeVisible()

        await page.evaluate(() => document.fonts.ready)
        await page.screenshot({ path: testInfo.outputPath(`${name}.png`), fullPage: true })
        expect(errors).toEqual([])
        expect(browser.version()).toMatch(/^\d+\.\d+\.\d+\.\d+$/)
      })
    })
  }
}
