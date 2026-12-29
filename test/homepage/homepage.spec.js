const { test, expect } = require("@playwright/test");

const sections = ["Introduction", "News", "Research", "Publications", "Projects", "Awards"];

for (const theme of ["light", "dark"]) {
  test(`academic homepage structure, layout, navigation and links (${theme})`, async ({ page, request }, testInfo) => {
    await page.emulateMedia({ colorScheme: theme });
    await page.addInitScript((setting) => localStorage.setItem("theme", setting), theme);
    const response = await page.goto("/", { waitUntil: "domcontentloaded" });
    expect(response.ok()).toBeTruthy();

    const home = page.locator(".jl-home");
    await expect(home).toBeVisible();
    await expect(home.getByRole("heading", { name: "Junghyeok Lee", exact: true })).toBeVisible();
    await expect(home.getByRole("heading", { name: "Education", exact: true })).toBeVisible();
    await expect(home.getByRole("heading", { name: "Experience", exact: true })).toBeVisible();
    await expect(home.locator(".jl-timeline li").first()).toBeVisible();
    await expect(home.locator(".jl-research-card").first()).toBeVisible();
    await expect(home.locator("#News")).toContainText("ICCD 2025");
    await expect(home.locator("#Publications")).toContainText("PriME");
    await expect(home.locator("#Publications")).toContainText("XNC");
    await expect(home.locator("#Publications")).toContainText("Survey of CPU and Memory Simulators");
    await expect(home.locator("#Projects .jl-records li").first()).toBeVisible();
    await expect(home.locator("#Awards .jl-records li").first()).toBeVisible();
    for (const name of ["Talks & Lectures", "Media & Impact", "Blog"]) {
      await expect(home.getByRole("heading", { name, exact: true })).toHaveCount(0);
    }

    for (const id of sections) {
      await expect(home.locator(`#${id}`)).toBeVisible();
      await expect(home.locator(`.jl-index a[href="#${id}"]`)).toBeVisible();
    }
    await expect.poll(() => home.locator(".jl-portrait").evaluate((img) => img.complete && img.naturalWidth > 0)).toBeTruthy();

    const layout = await home.evaluate((node) => {
      const sidebar = node.querySelector(".jl-sidebar").getBoundingClientRect();
      const main = node.querySelector(".jl-main").getBoundingClientRect();
      return {
        mobileStack: sidebar.bottom <= main.top + 2,
        desktopColumns: sidebar.right <= main.left + 2,
        overflow: Math.max(0, node.scrollWidth - node.clientWidth),
      };
    });
    if (testInfo.project.name === "mobile") expect(layout.mobileStack).toBeTruthy();
    else expect(layout.desktopColumns).toBeTruthy();
    expect(layout.overflow).toBeLessThanOrEqual(3);

    await expect
      .poll(() => home.evaluate((el) => getComputedStyle(el).getPropertyValue("--jl-accent").trim()))
      .toBe(theme === "dark" ? "#8fc9e6" : "#245b79");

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

    await page.screenshot({ path: testInfo.outputPath("homepage.png"), fullPage: true, animations: "disabled" });

    await home.locator('.jl-index a[href="#Publications"]').click();
    await expect(page).toHaveURL(/#Publications$/);
    await expect(home.locator("#Publications h2").first()).toBeInViewport();
    const bib = home.locator("#Publications").getByRole("button", { name: "Bib", exact: true }).first();
    await expect(bib).toBeVisible();
    await bib.click();
    await expect(
      home
        .locator("#Publications")
        .getByText(/@inproceedings\s*\{/i)
        .filter({ visible: true })
        .first()
    ).toBeVisible();
  });
}

test("dedicated publications, CV, news and running pages remain available", async ({ page, request }) => {
  for (const [url, selector] of [
    ["/publications/", ".publications"],
    ["/cv/", ".cv-pdf-container"],
    ["/news/", "body"],
    ["/running/", ".interests-page"],
  ]) {
    const response = await page.goto(url, { waitUntil: "domcontentloaded" });
    expect(response.ok(), url).toBeTruthy();
    await expect(page.locator(selector).first()).toBeVisible();
  }
  await expect(page.locator(".interests-page")).toContainText("Running Records");
  await expect.poll(() => page.locator(".interests-hero img").evaluate((img) => img.complete && img.naturalWidth > 0)).toBeTruthy();
  const pdf = await request.head("/assets/pdf/CV_Junghyeok_Lee_2026_10.pdf");
  expect(pdf.ok()).toBeTruthy();
  expect(pdf.headers()["content-type"]).toContain("application/pdf");
});
