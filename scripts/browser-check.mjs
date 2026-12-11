import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const origin = process.env.APX_TEST_URL ?? 'http://127.0.0.1:8123';
const routes = [
    ['home', '/', 'Precision in Every Move'],
    ['about', '/about', 'Driven by Organized Operations'],
    ['services', '/services', 'Comprehensive Logistics Yard Services'],
    ['booking', '/booking', 'Request a Logistics Service'],
    ['contact', '/contact', 'Let’s Talk Logistics'],
];
const browser = await chromium.launch({ headless: true });
const errors = [];
await mkdir('screenshots/browser-check', { recursive: true });

try {
    for (const [name, path, expectedHeading] of routes) {
        for (const viewport of [
            { label: 'desktop', width: 1440, height: 1000 },
            { label: 'mobile', width: 390, height: 844 },
        ]) {
            const page = await browser.newPage({
                viewport: { width: viewport.width, height: viewport.height },
                deviceScaleFactor: 1,
            });
            page.on('pageerror', (error) =>
                errors.push(`${name}/${viewport.label}: ${error.message}`),
            );
            page.on('console', (message) => {
                if (message.type() === 'error')
                    errors.push(
                        `${name}/${viewport.label} console: ${message.text()}`,
                    );
            });
            const response = await page.goto(`${origin}${path}`, {
                waitUntil: 'networkidle',
            });
            if (!response?.ok())
                throw new Error(`${path} returned HTTP ${response?.status()}`);
            if (!(await response.headerValue('content-security-policy')))
                throw new Error(
                    `${path} missing Content-Security-Policy header`,
                );
            await page.locator('h1').first().waitFor();
            const heading = await page.locator('h1').allTextContents();
            const normalizedHeading = heading
                .join(' ')
                .toLowerCase()
                .replace(/[^a-z0-9]/g, '');
            if (
                !normalizedHeading.includes(
                    expectedHeading.toLowerCase().replace(/[^a-z0-9]/g, ''),
                )
            ) {
                throw new Error(
                    `${path} expected heading "${expectedHeading}", got "${heading.join(' | ')}"`,
                );
            }
            await page.screenshot({
                path: `screenshots/browser-check/${name}-${viewport.label}.png`,
                fullPage: true,
                animations: 'disabled',
            });
            if (name === 'home' && viewport.label === 'desktop') {
                await page
                    .locator('.yard-canvas canvas')
                    .waitFor({ state: 'visible' });
                const pauseButton = page.getByRole('button', {
                    name: 'Pause animated container yard scene',
                });
                await pauseButton.click();
                await page
                    .getByRole('button', {
                        name: 'Play animated container yard scene',
                    })
                    .waitFor({ state: 'visible' });
            }
            const dimensions = await page.evaluate(() => ({
                width: document.documentElement.scrollWidth,
                viewport: window.innerWidth,
            }));
            if (dimensions.width > dimensions.viewport + 1)
                throw new Error(
                    `${path} overflows at ${viewport.width}px (${dimensions.width}px)`,
                );

            if (viewport.label === 'mobile') {
                const menu = page.getByRole('button', {
                    name: 'Open navigation menu',
                });
                await menu.click();
                await page
                    .getByRole('navigation', { name: 'Mobile navigation' })
                    .getByRole('link', { name: 'About Us' })
                    .waitFor({ state: 'visible' });
                await page.keyboard.press('Escape');
                await page
                    .getByRole('button', { name: 'Open navigation menu' })
                    .waitFor({ state: 'visible' });
            }
            await page.close();
        }
    }
} finally {
    await browser.close();
}

if (errors.length) throw new Error(errors.join('\n'));
console.log(
    `Passed ${routes.length} pages at desktop and mobile sizes. Screenshots saved under screenshots/browser-check/.`,
);
