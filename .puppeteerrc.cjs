const { join } = require("node:path");

/**
 * scripts/prerender.mjs launches with headless: "shell", so only
 * chrome-headless-shell is needed — skipping full Chrome saves ~350 MB per
 * install. The cache lives inside the project so build environments that reset
 * the home directory (Vercel, Docker) still find the browser at prerender time.
 * @type {import("puppeteer").Configuration}
 */
module.exports = {
    cacheDirectory: join(__dirname, ".cache", "puppeteer"),
    chrome: { skipDownload: true },
};
