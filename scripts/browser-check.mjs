import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const origin = process.env.APX_TEST_URL ?? 'http://127.0.0.1:8123';
const routes = [
    ['home', '/', 'Book the Move. Keep Operations Moving.'],
    ['privacy-policy', '/privacy-policy', 'Privacy Policy'],
    ['terms-of-use', '/terms-of-use', 'Terms of Use'],
];
const browser = await chromium.launch({ headless: true });
const errors = [];
const screenshotDirectory =
    process.env.APX_SCREENSHOT_DIR ?? 'screenshots/browser-check';
await mkdir(screenshotDirectory, { recursive: true });

try {
    for (const [name, path, expectedHeading] of routes) {
        const viewports =
            name === 'home'
                ? [
                      { label: '320', width: 320, height: 740 },
                      { label: '360', width: 360, height: 780 },
                      { label: 'mobile', width: 390, height: 844 },
                      { label: '414', width: 414, height: 896 },
                      { label: '768', width: 768, height: 900 },
                      { label: '1024', width: 1024, height: 900 },
                      { label: 'desktop', width: 1440, height: 1000 },
                      { label: '1920', width: 1920, height: 1080 },
                  ]
                : [
                      { label: 'desktop', width: 1440, height: 1000 },
                      { label: 'mobile', width: 390, height: 844 },
                  ];
        for (const viewport of viewports) {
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
            if (name === 'home') {
                if (viewport.width === 1440) {
                    const header = page.locator('.site-header.landing-header');
                    const floatingHeader = await header.boundingBox();
                    if (
                        !floatingHeader ||
                        floatingHeader.width >= viewport.width - 80 ||
                        floatingHeader.y < 8
                    ) {
                        throw new Error(
                            'The landing navigation did not start in its floating state',
                        );
                    }

                    await page.evaluate(() => window.scrollTo(0, 70));
                    await page.waitForTimeout(500);
                    const movingHeader = await header.boundingBox();
                    if (
                        !movingHeader ||
                        movingHeader.width <= floatingHeader.width ||
                        movingHeader.x >= floatingHeader.x ||
                        movingHeader.y >= floatingHeader.y
                    ) {
                        throw new Error(
                            'The landing navigation did not animate continuously toward the top',
                        );
                    }

                    await page.evaluate(() => window.scrollTo(0, 180));
                    await page.waitForTimeout(900);
                    const pinnedHeader = await header.boundingBox();
                    if (
                        !pinnedHeader ||
                        pinnedHeader.x > 1 ||
                        pinnedHeader.y > 1 ||
                        pinnedHeader.width < viewport.width - 2
                    ) {
                        throw new Error(
                            'The landing navigation did not finish flush to the top',
                        );
                    }

                    await page.evaluate(() => window.scrollTo(0, 0));
                    await page.waitForTimeout(900);
                    const returnedHeader = await header.boundingBox();
                    if (
                        !returnedHeader ||
                        Math.abs(returnedHeader.x - floatingHeader.x) > 2 ||
                        Math.abs(returnedHeader.width - floatingHeader.width) > 2
                    ) {
                        throw new Error(
                            'The floating navigation did not smoothly reverse when scrolling up',
                        );
                    }

                    const canvas = page.locator('.yard-canvas canvas');
                    await canvas
                        .waitFor({ state: 'visible', timeout: 7000 })
                        .catch(() => undefined);
                    if (await canvas.count()) {
                        const pause = page.getByRole('button', {
                            name: 'Pause animated container yard scene',
                        });
                        await pause.click();
                        await page
                            .getByRole('button', {
                                name: 'Play animated container yard scene',
                            })
                            .waitFor({ state: 'visible' });
                    } else if (
                        !(await page.locator('.hero-static-image').count())
                    ) {
                        throw new Error(
                            'The hero did not render its 3D scene or photo fallback',
                        );
                    }
                }
                const bookingLinks = await page
                    .getByRole('link', { name: 'Book Now' })
                    .all();
                if (bookingLinks.length < 2)
                    throw new Error('Home page is missing Book Now actions');
                for (const link of bookingLinks) {
                    if ((await link.getAttribute('href')) !== '/login')
                        throw new Error(
                            'A Book Now action does not link to /login',
                        );
                }
                for (const anchor of [
                    'home',
                    'about',
                    'benefits',
                    'services',
                    'how-it-works',
                    'features',
                    'contact',
                ]) {
                    if (!(await page.locator(`#${anchor}`).count()))
                        throw new Error(
                            `Home page is missing the #${anchor} section`,
                        );
                }
                for (const link of await page
                    .getByRole('navigation', { name: 'On this page' })
                    .locator('a')
                    .all()) {
                    const href = await link.getAttribute('href');
                    const target = href?.split('#')[1];
                    if (!target || !(await page.locator(`#${target}`).count()))
                        throw new Error(
                            `Navigation link does not target a home section: ${href}`,
                        );
                }
                if (
                    viewport.label === 'desktop' ||
                    viewport.label === 'mobile'
                ) {
                    await page.evaluate(() => {
                        document
                            .querySelectorAll('img[loading="lazy"]')
                            .forEach((image) => {
                                image.loading = 'eager';
                            });
                    });
                    await page.evaluate(() =>
                        Promise.all(
                            [...document.images].map((image) =>
                                image.decode().catch(() => undefined),
                            ),
                        ),
                    );
                    await page.screenshot({
                        path: `${screenshotDirectory}/${name}-${viewport.label}.png`,
                        fullPage: true,
                        animations: 'disabled',
                    });
                }
                if (viewport.width === 1440 || viewport.width === 390) {
                    if (viewport.width === 1440) {
                        for (const id of [
                            'home',
                            'about',
                            'benefits',
                            'services',
                            'how-it-works',
                            'features',
                            'contact',
                        ]) {
                            await page.evaluate((target) => {
                                document
                                    .getElementById(target)
                                    ?.scrollIntoView({
                                        block: 'start',
                                        behavior: 'instant',
                                    });
                            }, id);
                            await page.waitForTimeout(240);
                            const activeHref = await page
                                .locator('.desktop-nav .nav-link.active')
                                .getAttribute('href');
                            if (activeHref !== `/#${id}`)
                                throw new Error(
                                    `ScrollSpy did not activate #${id}; active link was ${activeHref}`,
                                );
                        }
                    }
                    const journey = [
                        'home',
                        'about',
                        'services',
                        'how-it-works',
                        'benefits',
                        'features',
                        'operations',
                        'final-cta',
                        'contact',
                    ];
                    for (const id of journey) {
                        await page.evaluate((target) => {
                            document.getElementById(target)?.scrollIntoView({
                                block: 'start',
                                behavior: 'instant',
                            });
                        }, id);
                        await page.waitForTimeout(220);
                    }
                    for (const id of [...journey].reverse()) {
                        await page.evaluate((target) => {
                            document.getElementById(target)?.scrollIntoView({
                                block: 'start',
                                behavior: 'instant',
                            });
                        }, id);
                        await page.waitForTimeout(120);
                    }
                    await page.evaluate(() =>
                        document.getElementById('home')?.scrollIntoView({
                            block: 'start',
                            behavior: 'instant',
                        }),
                    );
                }
            }
            if (
                name !== 'home' &&
                (viewport.label === 'desktop' || viewport.label === 'mobile')
            ) {
                await page.screenshot({
                    path: `${screenshotDirectory}/${name}-${viewport.label}.png`,
                    fullPage: true,
                    animations: 'disabled',
                });
            }
            const dimensions = await page.evaluate(() => ({
                width: document.documentElement.scrollWidth,
                viewport: window.innerWidth,
            }));
            if (dimensions.width > dimensions.viewport + 1)
                throw new Error(
                    `${path} overflows at ${viewport.width}px (${dimensions.width}px)`,
                );

            if (viewport.width <= 760) {
                const menu = page.getByRole('button', {
                    name: 'Open navigation menu',
                });
                await menu.click();
                await page
                    .getByRole('navigation', { name: 'On this page' })
                    .getByRole('link', { name: 'About' })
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
    `Passed ${routes.length} pages at desktop and mobile sizes. Screenshots saved under ${screenshotDirectory}.`,
);
