const { test, expect } = require("@playwright/test");

test.use({baseURL: "https://jhy20k.github.io/"});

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
    await expect(home.locator(".jl-portrait")).toHaveCSS("opacity", "1");
    await expect(home.locator(".contact p")).toHaveText("Contact");
    await expect(home.locator(".interests")).toHaveText("Research Interests");
    await expect(home.locator(".interest-tree")).toBeVisible();
    await expect(home.locator(".interest-tree")).toContainText("LLM Compression");
    await expect(home.locator(".interest-tree")).toContainText("AI Agent");
    await expect(home.locator(".contact a[href='https://x.com/j_h__lee']")).toHaveText("X");
    const stops = home.locator(".stop");
    await expect(stops).toHaveCount(5);
    await expect(stops.first()).toContainText("IDSL");
    await expect(stops.last()).toContainText("Ph.D.");
    for (const selector of [".stop time", ".stop b"]) {
      const boxes = await home.locator(selector).evaluateAll((ns) =>
        ns.map((n) => {
          const range = document.createRange();
          range.selectNodeContents(n);
          const r = range.getBoundingClientRect();
          return [r.left, r.right];
        })
      );
      for (let i = 1; i < boxes.length; i++) expect(boxes[i][0]).toBeGreaterThan(boxes[i - 1][1]);
    }
    const dot = home.locator(".stop[data-n='1'] i");
    if (testInfo.project.name === "desktop") {
      await dot.hover();
      await expect(home.locator("#eventTip")).toBeVisible();
    }
    if (testInfo.project.name === "mobile") await dot.tap();
    else await dot.click();
    await expect(home.locator("#eventTip")).toBeVisible();
    await expect(home.locator("#eventTip")).toContainText("Sep 2023");
    await page.screenshot({ path: testInfo.outputPath("timeline.png") });
    await page.keyboard.press("Escape");
    await expect(home.locator("#eventTip")).toBeHidden();
    await home.locator("#Education summary").click();
    await expect(home.locator("#Education")).toHaveAttribute("open", "");
    await home.locator("#Education summary").press("Enter");
    await expect(home.locator("#Education")).not.toHaveAttribute("open", "");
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
    await expect(page.locator("#navbar a[href='/news/']")).toHaveCount(0);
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
    await page.evaluate(async () => {
      await Promise.all(
        document
          .getAnimations()
          .filter((a) => a.effect.getComputedTiming().endTime < 1000)
          .map((a) => a.finished.catch(() => {}))
      );
      window.scrollTo(0, 0);
    });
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
    const originalAbstracts = await publications.locator(".jl-abs-panel p").allTextContents();
    await page.goto("/publications/", { waitUntil: "domcontentloaded" });
    const catalog = page.locator("#Publications");
    await expect(catalog.getByRole("searchbox")).toBeVisible();
    await page.screenshot({ path: testInfo.outputPath("catalog.png"), fullPage: true });
    await checkPapers(catalog);
    expect(await catalog.locator(".jl-abs-panel p").allTextContents()).toEqual(originalAbstracts);
    await catalog.getByRole("button", { name: "LLM Compression" }).click();
    await catalog.getByRole("searchbox").fill("XNC");
    await expect(catalog.getByRole("status")).toHaveText("1 of 3 publications");
    await expect(catalog.locator("#lee2025xnc")).toBeVisible();
    await catalog.getByRole("button", { name: "Architecture Simulation" }).click();
    await expect(catalog.getByRole("status")).toHaveText("0 of 3 publications");

    await page.goto("/news/", { waitUntil: "commit" });
    await expect(page).toHaveURL(/\/#News$/);
    await expect(page.locator(".jl-news li")).toHaveCount(4);
    await expect(page.locator(".jl-news")).toContainText("ICCD 2025");
  });
}

test("dedicated publications, CV, news and running pages remain available", async ({ page, request }, testInfo) => {
  for (const [url, selector] of [
    ["/publications/", ".publications"],
    ["/cv/", ".cv-pdf-container"],

    ["/running/", ".interests-page"],
  ]) {
    const response = await page.goto(url, { waitUntil: "domcontentloaded" });
    expect(response.ok(), url).toBeTruthy();
    await expect(page.locator(selector).first()).toBeVisible();
    await expect(page.locator("#navbar a[href='/news/']")).toHaveCount(0);
    if (url === "/cv/") await expect(page.locator("#cv-pdf-pages canvas").first()).toBeVisible({ timeout: 20000 });
    await page.screenshot({ path: testInfo.outputPath(url.split("/")[1] + ".png") });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), url).toBeLessThanOrEqual(3);
  }
  await expect(page.locator(".interests-page")).toContainText("Running Records");
  await expect(page.locator(".course[data-ready] canvas")).toHaveCount(2);
  await expect
    .poll(() =>
      page.locator(".course canvas").evaluateAll((items) =>
        items.every((c) =>
          c
            .getContext("2d")
            .getImageData(0, 0, c.width, c.height)
            .data.some((v) => v > 0)
        )
      )
    )
    .toBeTruthy();
  const pdf = await request.head("/assets/pdf/CV_Junghyeok_Lee_2026_10.pdf");
  expect(pdf.ok()).toBeTruthy();
  expect(pdf.headers()["content-type"]).toContain("application/pdf");
});
async function checkPapers(publications) {
  const cards = publications.locator("ol.bibliography > li");
  await expect(cards).toHaveCount(3);
  const catalog = await publications.evaluate((el) => el.classList.contains("jl-catalog"));
  await expect(publications.locator(".jl-paper-summary")).toHaveCount(0);
  await expect(publications.getByRole("button", { name: "Copy BibTeX", exact: true })).toHaveCount(0);
  await expect(publications.locator(".jl-abs-toggle")).toHaveCount(3);
  for (let i = 0; i < 3; i++) {
    const button = cards.nth(i).locator(".jl-abs-toggle"),
      panel = cards.nth(i).locator(".jl-abs-panel");
    await expect(panel).toBeHidden();
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await button.click();
    await expect(panel).toBeVisible();
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await expect(panel).toHaveText(/.{1500}/);
    await expect(panel.locator("br,a")).toHaveCount(0);
    await expect(panel.locator("p")).toHaveCount(1);
    expect(await panel.textContent()).not.toMatch(/[\r\n]/);
    if (i === 0) {
      const path = test.info().outputPath(catalog ? "abstract.png" : "home-abstract.png");
      await publications.page().screenshot({ path, fullPage: true, animations: "disabled" });
    }
    await button.press("Enter");
    await expect(panel).toBeHidden();
    await expect(button).toHaveAttribute("aria-expanded", "false");
  }
  await expect(publications.getByRole("status")).toHaveText("3 of 3 publications");
  await expect
    .poll(() => publications.locator("img.preview").evaluateAll((images) => images.every((img) => img.complete && img.naturalWidth > 0)))
    .toBeTruthy();
  const filters = publications.getByRole("group", { name: "Filter publications by research topic" });
  const topics = [
    ["All", ["lee2025prime", "lee2025xnc", "hwang2025survey"]],
    ["Processing-in-Memory", ["lee2025prime"]],
    ["LLM Compression", ["lee2025prime", "lee2025xnc"]],
    ["Architecture Simulation", ["hwang2025survey"]],
    ["Memory Systems", ["lee2025prime", "hwang2025survey"]],
    ["AI Agent", []],
  ];
  await expect(filters.getByRole("button")).toHaveText(topics.map(([label]) => label));
  for (const [label, ids] of topics) {
    const button = filters.getByRole("button", { name: label, exact: true });
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(filters.locator('[aria-pressed="true"]')).toHaveCount(1);
    await expect(publications.getByRole("status")).toHaveText(
      ids.length + " of 3 publications" + (label === "AI Agent" ? " · Ongoing Research" : "")
    );
    for (const id of topics[0][1]) {
      const entry = publications.locator("#" + id);
      if (ids.includes(id)) await expect(entry).toBeVisible();
      else await expect(entry).toBeHidden();
    }
  }
  if (catalog) await publications.page().screenshot({ path: test.info().outputPath("ongoing.png"), fullPage: true });
  await filters.getByRole("button", { name: "All", exact: true }).click();
  await expect(publications.getByRole("status")).toHaveText("3 of 3 publications");
  const bib = publications.getByRole("button", { name: "Bib", exact: true }).first();
  await expect(bib).toBeVisible();
  await bib.click();
  await expect(publications.locator("div.bibtex").first()).toBeVisible();
}

test("Research tree links all three papers across topics", async ({ page }, testInfo) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const tree = page.locator(".interest-tree");
  await expect(tree.locator(".tree-root")).toContainText("3 papers");
  await expect(tree.locator(".paper-count")).toHaveText(["1", "2", "1", "2"]);
  await expect(tree.locator(".tree-leaf")).toContainText("Ongoing Research");
  await expect(tree.locator(".branches summary")).toHaveText([
    "Processing-in-Memory1",
    "LLM Compression2",
    "Architecture Simulation1",
    "Memory Systems2",
  ]);
  const sidebar = page.locator(".jl-sidebar");
  await expect(sidebar).toHaveCSS("overflow-y", "visible");
  await expect(sidebar).toHaveCSS("max-height", "none");
  await expect.poll(() => sidebar.evaluate((el) => el.scrollHeight - el.clientHeight)).toBeLessThanOrEqual(2);
  for (const branch of ["pim", "compression", "simulation", "memory"]) {
    const summary = tree.locator('[data-branch="' + branch + '"] summary');
    if (testInfo.project.name === "mobile") await summary.tap();
    else await summary.click();
  }
  await expect(tree.locator("li a")).toHaveCount(6);
  await expect(tree.locator('a[href="#lee2025prime"] small')).toHaveText(["2025 ICCD", "2025 ICCD", "2025 ICCD"]);
  await expect(tree.locator('a[href="#lee2025xnc"] small')).toHaveText(["2025 ISCAS"]);
  await expect(tree.locator('a[href="#hwang2025survey"] small')).toHaveText(["2025 SMPT", "2025 SMPT"]);
  await expect(tree.locator('a[href="#lee2025prime"]')).toHaveCount(3);
  await expect.poll(() => sidebar.evaluate((el) => el.scrollHeight - el.clientHeight)).toBeLessThanOrEqual(2);
  await page.locator(".jl-sidebar .cv").scrollIntoViewIfNeeded();
  await expect(page.locator(".jl-sidebar .cv")).toBeInViewport();
  await tree.screenshot({ animations: "disabled", path: testInfo.outputPath("interests.png") });
  const links = tree.locator("li a");
  for (const index of [0, 1, 3, 4, 5, 2]) {
    const link = links.nth(index);
    const hash = await link.getAttribute("href");
    if (testInfo.project.name === "mobile") await link.tap();
    else await link.click();
    await expect(page.locator("#Research")).toHaveAttribute("open", "");
    await expect(page.locator(".paper-selected " + hash)).toBeInViewport();
    await expect.poll(() => new URL(page.url()).hash).toBe(hash);
    await expect.poll(() => page.locator(".paper-selected " + hash + " .title").evaluate((el) => el.getBoundingClientRect().top)).toBeGreaterThan(45);
  }
  await expect(page).toHaveURL(/#lee2025xnc$/);
  await page.screenshot({ path: testInfo.outputPath("selected.png"), animations: "disabled" });
  await page.reload();
  await expect(page.locator(".paper-selected #lee2025xnc")).toBeInViewport();
});

test("Halftone responds to pointer position and honors reduced motion", async ({ page }, testInfo) => {
  if (testInfo.project.name === "mobile") {
    await page.goto("/");
    const title = page.locator("#Experience summary");
    await title.tap();
    await expect(page.locator("#Experience li").first()).toBeVisible();
    return;
  }
  await page.goto("/");
  const cv = page.locator(".jl-sidebar .cv");
  await expect(cv).not.toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await cv.hover();
  await expect.poll(() => cv.evaluate((el) => getComputedStyle(el, "::before").animationName)).toBe("cv-ink");
  await cv.screenshot({ path: testInfo.outputPath("cv-hover.png") });
  const track = page.locator(".track");
  await track.scrollIntoViewIfNeeded();
  const box = await track.boundingBox();
  const canvas = page.locator("#waves");
  const draw = async (y) => {
    await page.mouse.move(box.x + box.width * 0.49, box.y + box.height * y);
    return canvas.evaluate((el) => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done(el.toDataURL())))));
  };
  const a = await draw(0.32),
    b = await draw(0.7);
  expect(a !== b).toBeTruthy();
  const summary = page.locator(".branches summary").first();
  await summary.hover();
  await expect(summary).toHaveCSS("--px", /[%]/);
  await summary.click();
  await expect(page.locator(".branches details").first()).toHaveAttribute("open", "");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.locator("#Experience summary").click();
  expect(await page.locator("#Experience .fold-body").evaluate((el) => el.getAnimations().length)).toBe(0);
});
test("Road and trail race markers", async ({ page }, testInfo) => {
  await page.goto("/running/");
  await expect(page.locator(".course[data-ready]")).toHaveCount(2);
  const markers = page.locator(".race button");
  for (const course of await page.locator(".course").all()) {
    const boxes = await course.locator("button").evaluateAll((items) => items.map((b) => b.getBoundingClientRect().toJSON()));
    for (const [i, b] of boxes.entries()) {
      expect(b.left).toBeGreaterThanOrEqual(0);
      expect(b.right).toBeLessThanOrEqual(page.viewportSize().width);
      for (const c of boxes.slice(i + 1)) expect(b.right <= c.left || b.left >= c.right || b.bottom <= c.top || b.top >= c.bottom).toBeTruthy();
    }
    const canvas = course.locator("canvas");
    await canvas.evaluate((el) => el.scrollIntoView({ behavior: "instant", block: "center" }));
    await page.mouse.move(1, 1);
    const pos = { x: 54, y: 46 };
    await canvas.evaluate((c) => {
      const scale = c.width / c.clientWidth,
        ctx = c.getContext("2d");
      c.addEventListener("pointerdown", start, { once: true });
      c.addEventListener("pointermove", start, { once: true });
      function start(e) {
        const startTime = performance.now();
        function sample() {
          const data = ctx.getImageData(12 * scale, 4 * scale, 84 * scale, 84 * scale).data;
          if (data.some((v) => v !== 0)) c.dataset.wave = "seen";
          else if (performance.now() - startTime < 600) requestAnimationFrame(sample);
        }
        requestAnimationFrame(sample);
      }
    });
    if (testInfo.project.name === "mobile") await canvas.tap({ position: pos });
    else await canvas.hover({ position: pos });
    await expect(canvas).toHaveAttribute("data-wave", "seen");
  }
  await expect(markers).toHaveCount(6);
  await expect(page.locator(".race > small")).toHaveCount(0);
  for (const button of await markers.all()) {
    if (testInfo.project.name === "mobile") await button.tap();
    else await button.hover();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator(".race-detail")).toContainText([await button.getAttribute("data-event")]);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.screenshot({ path: testInfo.outputPath("races.png"), fullPage: true });
});

test("Published research tree links to a paper with its original abstract", async ({ page }, testInfo) => {
  const faults = [];
  page.on("pageerror", (error) => faults.push(error.message));
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const branch = page.locator('.interest-tree [data-branch="compression"]');
  await branch.locator("summary").click();
  const link = branch.locator('a[href="#lee2025xnc"]');
  await expect(link.locator("small")).toHaveText("2025 ISCAS");
  if (testInfo.project.name === "mobile") await link.tap();
  else await link.click();
  const paper = page.locator(".paper-selected #lee2025xnc");
  await expect(paper).toBeInViewport();
  const button = paper.locator(".jl-abs-toggle");
  const panel = paper.locator(".jl-abs-panel");
  await expect(panel).toBeHidden();
  await button.click();
  await expect(panel).toBeVisible();
  const original = await panel.locator("p").textContent();
  await page.screenshot({ path: testInfo.outputPath("abstract-from-tree.png"), animations: "disabled" });
  await page.goto("/publications/");
  await page.locator("#lee2025xnc .jl-abs-toggle").click();
  await expect(page.locator("#lee2025xnc .jl-abs-panel p")).toHaveText(original);
  await expect(page.locator(".copy-cite")).toHaveCount(0);
  expect(faults).toEqual([]);
});
