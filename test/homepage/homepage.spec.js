const { test, expect } = require("@playwright/test");

test.use({ baseURL: "https://jhy20k.github.io/" });
const sections = ["Introduction", "Education", "Experience", "News", "Research", "Publications"];

for (const theme of ["light", "dark"]) {
  test(`academic homepage structure, layout, navigation and links (${theme})`, async ({ page, request }, testInfo) => {
    await page.emulateMedia({ colorScheme: theme });
    await page.addInitScript((setting) => localStorage.setItem("theme", setting), theme);
    const response = await page.goto("/", { waitUntil: "domcontentloaded" });
    expect(new URL(response.url()).host).toBe("jhy20k.github.io");
    expect(response.ok()).toBeTruthy();

    const home = page.locator(".jl-home");
    await expect(home).toBeVisible();
    await expect(page.locator("footer")).toHaveCSS("position", "static");
    await expect(page.locator("#navbar .navbar-menu-list a[href='/']")).toHaveCount(1);
    await expect(home.getByRole("heading", { name: "Junghyeok Lee", exact: true })).toBeVisible();
    await expect(home.getByRole("heading", { name: "Education", exact: true })).toBeVisible();
    await expect(home.getByRole("heading", { name: "Experience", exact: true })).toBeVisible();
    await expect(home.locator(".fold[open]")).toHaveCount(1);
    const plate = home.locator(".plate");
    await plate.click();
    await expect(plate).toHaveAttribute("aria-pressed", "true");
    await plate.click();
    const stops = home.locator(".stop");
    await expect(stops).toHaveCount(7);
    await expect(home).not.toContainText("IEEE CASS");
    const overlap = await home.locator(".stop span").evaluateAll((nodes) => {
      const boxes = nodes.map((n) => n.getBoundingClientRect());
      return boxes.some((a, i) => boxes.slice(i + 1).some((b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top));
    });
    expect(overlap).toBeFalsy();
    const x = await stops.evaluateAll((ns) => ns.map((n) => parseFloat(n.style.left)));
    expect(x[1]).toBeCloseTo((100 * 83) / 126, 2);
    await home.locator(".range button").last().click();
    await expect(home.locator(".stop:not([hidden])")).toHaveCount(6);
    const dot = home.locator(".stop[data-n='3'] i");
    if (testInfo.project.name === "desktop") {
      await dot.hover();
      await expect(home.locator("#eventTip")).toBeVisible();
      await page.screenshot({ path: testInfo.outputPath("timeline.png") });
    }
    if (testInfo.project.name === "mobile") await dot.tap();
    else await dot.click();
    await page.screenshot({ path: testInfo.outputPath("pinned.png") });
    await expect(home.locator("#eventTip")).toBeVisible();
    await expect(home.locator("#eventTip")).toContainText("Sep 2023");
    await page.keyboard.press("Escape");
    await expect(home.locator("#eventTip")).toBeHidden();
    await home.locator(".range button").first().click();
    await home.locator("#expand").click();
    await expect(home.locator(".fold[open]")).toHaveCount(4);
    await expect(home.locator(".jl-timeline li").first()).toBeVisible();
    await expect(home.locator("#News")).toContainText("ICCD 2025");
    await expect(home.locator("#Publications")).toContainText("PriME");
    await expect(home.locator("#Publications")).toContainText("XNC");
    await expect(home.locator("#Publications")).toContainText("Survey of CPU and Memory Simulators");
    await expect(home.locator("#Projects,.jl-sidebar-nav")).toHaveCount(0);
    await expect(home.locator(".jl-action")).toHaveCount(1);
    await expect(home.locator(".jl-action")).toHaveAttribute("href", "/cv/");
    await expect(home.locator("#News li")).toHaveCount(4);
    await expect(page.locator("#navbar a[href='/news/']")).toHaveCount(1);
    await expect(home.locator("#Awards")).toHaveCount(0);
    await expect(home).not.toContainText("Student Design Competition");
    for (const name of ["Talks & Lectures", "Media & Impact", "Blog", "Scholarships & Research Support", "Research Projects"]) {
      await expect(home.getByRole("heading", { name, exact: true })).toHaveCount(0);
    }

    for (const id of sections) {
      await expect(home.locator(`#${id}`)).toBeVisible();
    }
    await expect.poll(() => home.locator(".jl-portrait").evaluate((img) => img.complete && img.naturalWidth > 0)).toBeTruthy();

    await home.locator("#expand").click();
    await home.locator("#News summary").click();
    await page.mouse.move(0, 0);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: testInfo.outputPath("homepage.png"), fullPage: true, animations: "disabled" });

    const layout = await home.evaluate((node) => {
      const sidebar = node.querySelector(".jl-sidebar").getBoundingClientRect();
      const main = node.querySelector(".jl-main").getBoundingClientRect();
      return {
        mobileStack: sidebar.bottom <= main.top + 2,
        desktopColumns: sidebar.right <= main.left + 2,
        overflow: Math.max(0, node.scrollWidth - node.clientWidth, document.documentElement.scrollWidth - innerWidth),
        availableWidth: node.getBoundingClientRect().width / innerWidth,
      };
    });
    if (testInfo.project.name === "mobile") expect(layout.mobileStack).toBeTruthy();
    else expect(layout.desktopColumns).toBeTruthy();
    expect(layout.overflow).toBeLessThanOrEqual(3);
    expect(layout.availableWidth).toBeGreaterThan(0.9);
    if (testInfo.project.name === "desktop" || testInfo.project.name === "wide-desktop") {
      const boxes = await home
        .locator("#Education,#Experience,#News")
        .evaluateAll((items) => items.map((item) => item.getBoundingClientRect().toJSON()));
      expect(boxes[1].top).toBeGreaterThanOrEqual(boxes[0].bottom - 1);
      expect(boxes[2].top).toBeGreaterThanOrEqual(boxes[1].bottom - 1);
      await expect(home.getByRole("heading", { name: "Education", exact: true })).toBeInViewport();
      await expect(home.getByRole("heading", { name: "Experience", exact: true })).toBeInViewport();
      await expect(home.getByRole("heading", { name: "Latest News", exact: true })).toBeInViewport();
    }

    await expect
      .poll(() => home.evaluate((el) => getComputedStyle(el).getPropertyValue("--ink").trim()))
      .toBe(theme === "dark" ? "#aec47e" : "#596e32");

    const localLinks = await home.locator("a[href]").evaluateAll((anchors) => [
      ...new Set(
        anchors
          .map((a) => a.href)
          .filter((href) => {
            const u = new URL(href);
            return u.origin === location.origin && !u.hash;
          })
      ),
    ]);
    for (const href of localLinks) {
      const result = await request.head(href);
      expect(result.ok(), `local link: ${href}`).toBeTruthy();
    }

    await page.goto("/#Publications", { waitUntil: "domcontentloaded" });
    await expect(home.locator("#Research h2").first()).toBeInViewport();
    const publications = home.locator("#Publications");
    await checkPapers(publications);
    await page.goto("/publications/", { waitUntil: "domcontentloaded" });
    const catalog = page.locator("#Publications");
    await expect(catalog.getByRole("searchbox")).toBeVisible();
    await page.screenshot({ path: testInfo.outputPath("catalog.png"), fullPage: true });
    await checkPapers(catalog);
    await catalog.getByRole("button", { name: "LLM Compression" }).click();
    await catalog.getByRole("searchbox").fill("XNC");
    await expect(catalog.getByRole("status")).toHaveText("1 of 3 publications");
    await expect(catalog.locator("#lee2025xnc")).toBeVisible();
    await catalog.getByRole("button", { name: "Architecture & Simulation" }).click();
    await expect(catalog.getByRole("status")).toHaveText("0 of 3 publications");
    await page.goto("/news/", { waitUntil: "domcontentloaded" });
    await expect(page.locator(".jl-news li")).toHaveCount(4);
    await expect(page.locator(".jl-news")).toContainText("ICCD 2025");
  });
}

test("dedicated publications, CV, news and running pages remain available", async ({ page, request }, testInfo) => {
  for (const [url, selector] of [
    ["/publications/", ".publications"],
    ["/cv/", ".cv-pdf-container"],
    ["/news/", "body"],
    ["/running/", ".interests-page"],
  ]) {
    const response = await page.goto(url, { waitUntil: "domcontentloaded" });
    expect(response.ok(), url).toBeTruthy();
    await expect(page.locator(selector).first()).toBeVisible();
    if (url === "/cv/") await expect(page.locator("#cv-pdf-pages canvas").first()).toBeVisible({ timeout: 20000 });
    await page.screenshot({ path: testInfo.outputPath(url.split("/")[1] + ".png") });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), url).toBeLessThanOrEqual(3);
  }
  await expect(page.locator(".interests-page")).toContainText("Running Records");
  await expect.poll(() => page.locator(".interests-hero img").evaluate((img) => img.complete && img.naturalWidth > 0)).toBeTruthy();
  const pdf = await request.head("/assets/pdf/CV_Junghyeok_Lee_2026_10.pdf");
  expect(pdf.ok()).toBeTruthy();
  expect(pdf.headers()["content-type"]).toContain("application/pdf");
});
async function checkPapers(publications) {
  const cards = publications.locator("ol.bibliography > li");
  await expect(cards).toHaveCount(3);
  await expect(publications.locator(".jl-paper-summary")).toHaveCount(3);
  await expect(publications.getByRole("status")).toHaveText("3 of 3 publications");
  await expect
    .poll(() => publications.locator("img.preview").evaluateAll((images) => images.every((img) => img.complete && img.naturalWidth > 0)))
    .toBeTruthy();
  const filters = publications.getByRole("group", { name: "Filter publications by research topic" });
  const memory = filters.getByRole("button", { name: "Memory Systems & PIM", exact: true });
  await memory.click();
  await expect(memory).toHaveAttribute("aria-pressed", "true");
  await expect(publications.getByRole("status")).toHaveText("2 of 3 publications");
  await expect(publications.locator("#lee2025prime")).toBeVisible();
  await expect(publications.locator("#lee2025xnc")).toBeHidden();
  await filters.getByRole("button", { name: "LLM Compression", exact: true }).click();
  await expect(publications.locator("#lee2025xnc")).toBeVisible();
  await expect(publications.locator("#hwang2025survey")).toBeHidden();
  await filters.getByRole("button", { name: "Architecture & Simulation", exact: true }).click();
  await expect(publications.getByRole("status")).toHaveText("1 of 3 publications");
  await expect(publications.locator("#hwang2025survey")).toBeVisible();
  await filters.getByRole("button", { name: "All", exact: true }).click();
  await expect(publications.getByRole("status")).toHaveText("3 of 3 publications");
  const bib = publications.getByRole("button", { name: "Bib", exact: true }).first();
  await expect(bib).toBeVisible();
  await bib.click();
  await expect(publications.locator("div.bibtex").first()).toBeVisible();
}
