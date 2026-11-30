#!/usr/bin/env node
/**
 * Screenshots one page of the running app, so a visual change can be looked at before it is
 * called done (Claude opens the PNGs it prints). Desktop and mobile by default.
 *
 * Usage: pnpm dev   (in another terminal; POOL_REFILL_ENABLED=false keeps Gemini out of it)
 *        node scripts/shot.mjs /en/credits [--mobile | --desktop] [--full] [--out=dir]
 *
 * Writes `<out>/<page>-<desktop|mobile>.png` (default: the system temp folder's
 * `crossword-shots`). Against another host: SCREENSHOT_BASE_URL. The install screenshots of the
 * manifest are `pnpm screenshots`.
 */
import { mkdirSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { chromium, devices } from '@playwright/test'

const BASE_URL = process.env.SCREENSHOT_BASE_URL ?? 'http://localhost:7007'

/** The form factors of `capture-screenshots.mjs`. */
const FORM_FACTORS = {
  desktop: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 },
  mobile: { ...devices['Pixel 7'], viewport: { width: 412, height: 915 }, deviceScaleFactor: 2 },
}

const args = process.argv.slice(2)
const option = (name) => args.find((arg) => arg.startsWith(`--${name}=`))?.slice(name.length + 3)
const given = args.find((arg) => !arg.startsWith('--'))
if (!given) {
  console.error('Usage: node scripts/shot.mjs /en/credits [--mobile | --desktop] [--full] [--out=dir]')
  process.exit(1)
}
// Git Bash on Windows rewrites `/hy/credits` into `C:/Program Files/Git/hy/credits`; undo it.
const target = `/${given.replace(/^[a-z]:[\\/].*?[\\/]git(?=[\\/])/i, '').replace(/\\/g, '/').replace(/^\/+/, '')}`
const factors = args.includes('--mobile') ? ['mobile'] : args.includes('--desktop') ? ['desktop'] : ['desktop', 'mobile']
const out = path.resolve(option('out') ?? path.join(os.tmpdir(), 'crossword-shots'))
const slug = target.replace(/^\/+|\/+$/g, '').replace(/[^\w-]+/g, '_') || 'root'

try {
  await fetch(BASE_URL, { method: 'HEAD' })
} catch {
  console.error(`Nothing answers on ${BASE_URL}: start \`pnpm dev\` first (POOL_REFILL_ENABLED=false).`)
  process.exit(1)
}

mkdirSync(out, { recursive: true })
const browser = await chromium.launch()
try {
  for (const factor of factors) {
    const context = await browser.newContext({ ...FORM_FACTORS[factor], baseURL: BASE_URL, locale: 'en-US' })
    const page = await context.newPage()
    const response = await page.goto(target)
    await page.waitForLoadState('networkidle')
    await page.evaluate(() => document.fonts.ready)
    // The `next dev` badge and overlay.
    await page.addStyleTag({ content: 'nextjs-portal { display: none !important; }' })
    await page.waitForTimeout(400)
    const file = path.join(out, `${slug}-${factor}.png`)
    await page.screenshot({ path: file, fullPage: args.includes('--full') })
    console.log(`${response?.status() ?? '?'} ${file}`)
    await context.close()
  }
} finally {
  await browser.close()
}
