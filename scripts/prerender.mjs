/**
 * Renders every route in a headless browser after `vite build` and writes the
 * resulting HTML back into dist/, so crawlers that do not execute JavaScript
 * (most AI crawlers among them) receive the full page instead of an empty
 * <div id="root">. The React app still boots normally on top of it.
 *
 * Routes are loaded with ?prerender=1, which tells animated counters to render
 * their final values rather than counting up from zero.
 */
import { createServer } from "node:http";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { extname, join, resolve } from "node:path";
import puppeteer from "puppeteer";

const DIST = resolve("dist");
const SITE_URL = "https://crackedstudios.xyz";

const routes = [
    {
        path: "/",
        out: "index.html",
    },
    {
        path: "/event-payments",
        out: "event-payments/index.html",
        title: "Cashless Event Payments — Cracked Studios",
        description:
            "Cashless payments for events in Nigeria. Attendees pay with a reusable tap card, vendors take payment on a phone even offline, and organisers get one settlement after the event.",
    },
    {
        path: "/terms",
        out: "terms/index.html",
        title: "Terms of Service — Cracked Studios",
        description: "Terms of Service for Cracked Studios Limited (RC 9707544): event payments, software services and our products.",
    },
    {
        path: "/privacy",
        out: "privacy/index.html",
        title: "Privacy Policy — Cracked Studios",
        description: "How Cracked Studios Limited collects, uses and protects personal data under the Nigeria Data Protection Act 2023.",
    },
    {
        path: "/refunds",
        out: "refunds/index.html",
        title: "Refund Policy — Cracked Studios",
        description: "How to get unspent event balances, wrong charges and service payments refunded by Cracked Studios Limited.",
    },
    {
        path: "/neon-sentinel",
        out: "neon-sentinel/index.html",
        title: "Neon Sentinel — Cracked Studios",
        description:
            "Neon Sentinel is Cracked Studios' second 3D game title: designed, scoped, and resuming when production capacity allows.",
    },
];

const MIME = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".json": "application/json",
    ".txt": "text/plain; charset=utf-8",
    ".xml": "application/xml",
    ".woff2": "font/woff2",
};

const serveDist = () =>
    new Promise((ready) => {
        const server = createServer(async (req, res) => {
            const url = new URL(req.url, "http://127.0.0.1");
            let filePath = join(DIST, decodeURIComponent(url.pathname));

            if (!existsSync(filePath) || !extname(filePath)) {
                filePath = join(DIST, "index.html");
            }

            try {
                const body = await readFile(filePath);
                res.writeHead(200, {
                    "Content-Type": MIME[extname(filePath)] ?? "application/octet-stream",
                });
                res.end(body);
            } catch {
                res.writeHead(404).end("not found");
            }
        });

        server.listen(0, "127.0.0.1", () => ready({ server, port: server.address().port }));
    });

const setHead = (html, { title, description, canonical }) => {
    let out = html;

    if (title) {
        out = out
            .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
            .replace(
                /(<meta property="og:title" content=")[^"]*(")/,
                `$1${title}$2`,
            )
            .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${title}$2`);
    }

    if (description) {
        out = out
            .replace(/(<meta name="description" content=")[^"]*(")/, `$1${description}$2`)
            .replace(
                /(<meta property="og:description" content=")[^"]*(")/,
                `$1${description}$2`,
            )
            .replace(
                /(<meta name="twitter:description" content=")[^"]*(")/,
                `$1${description}$2`,
            );
    }

    if (canonical) {
        out = out
            .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${canonical}$2`)
            .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${canonical}$2`);
    }

    return out;
};

const { server, port } = await serveDist();
// "shell" uses chrome-headless-shell, which is what `puppeteer browsers install`
// leaves behind; set PUPPETEER_EXECUTABLE_PATH to point at any other Chrome.
let browser;

try {
    browser = await puppeteer.launch({
        headless: "shell",
        executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || undefined,
    });
} catch (error) {
    server.close();

    // A deploy that ships un-prerendered HTML is worse for SEO but still works;
    // a deploy that fails outright does not. Set PRERENDER_REQUIRED=1 to make
    // a missing browser a hard error instead.
    if (process.env.PRERENDER_REQUIRED === "1") {
        throw error;
    }

    console.warn(
        [
            "",
            "  !! PRERENDER SKIPPED — could not launch a browser.",
            `     ${error.message.split("\n")[0]}`,
            "     dist/ ships as a client-rendered SPA, so crawlers that do not run",
            "     JavaScript will see an empty page. Fix with:",
            "       npx puppeteer browsers install chrome",
            "     or set PUPPETEER_EXECUTABLE_PATH to an existing Chrome binary.",
            "",
        ].join("\n"),
    );

    process.exit(0);
}

try {
    for (const route of routes) {
        const page = await browser.newPage();
        await page.setViewport({ width: 1440, height: 900 });
        await page.goto(`http://127.0.0.1:${port}${route.path}?prerender=1`, {
            waitUntil: "networkidle0",
            timeout: 60_000,
        });
        await page.waitForSelector("#root > *", { timeout: 30_000 });
        // Let fonts settle and any deferred effects flush.
        await new Promise((done) => setTimeout(done, 1200));

        let html = await page.evaluate(() => `<!DOCTYPE html>${document.documentElement.outerHTML}`);
        await page.close();

        const canonical =
            route.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${route.path}`;
        html = setHead(html, { ...route, canonical });

        const target = join(DIST, route.out);
        await mkdir(join(target, ".."), { recursive: true });
        await writeFile(target, html, "utf8");

        const kb = (Buffer.byteLength(html) / 1024).toFixed(1);
        console.log(`prerendered ${route.path} -> dist/${route.out} (${kb} kB)`);
    }
} finally {
    await browser.close();
    server.close();
}
