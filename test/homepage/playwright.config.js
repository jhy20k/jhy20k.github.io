const { defineConfig } = require("@playwright/test");
const path = require("node:path");

module.exports = defineConfig({
  testDir: __dirname,
  timeout: 60000,
  expect: { timeout: 10000 },
  use: {
    baseURL: process.env.SITE_URL || "http://127.0.0.1:4000",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  webServer: process.env.SITE_URL
    ? undefined
    : {
        command: "python3 -m http.server 4000 --bind 127.0.0.1 --directory _site",
        cwd: path.resolve(__dirname, "../.."),
        url: "http://127.0.0.1:4000/",
        timeout: 30000,
      },
  projects: [
    { name: "wide-desktop", use: { viewport: { width: 1920, height: 1080 } } },
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
    { name: "laptop", use: { viewport: { width: 1024, height: 768 } } },
    { name: "tablet", use: { viewport: { width: 768, height: 1024 } } },
    { name: "mobile", use: { viewport: { width: 390, height: 844 }, isMobile: true, deviceScaleFactor: 2, hasTouch: true } },
  ],
});
