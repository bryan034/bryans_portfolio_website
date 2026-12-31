import { expect, test } from "@playwright/test";
test("selected projects opens with elo and connects to case studies", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Bryan Chang",
  );
  const selected = page.getByRole("region", { name: "Selected projects" });
  await selected.getByRole("button", { name: "View project" }).click();
  const preview = page.getByRole("dialog", { name: "elo", exact: true });
  await expect(
    preview.getByRole("link", { name: "Visit elo" }),
  ).toHaveAttribute("href", "https://elocareers.com");
  await preview.getByRole("button", { name: "Close", exact: true }).click();
  await expect(selected).toContainText("Applied AI / Full-stack");
  await expect(selected).toContainText("1 / 3");
  await selected.getByRole("button", { name: "Credit risk" }).click();
  await expect(selected).toContainText("Machine learning");
  await selected.getByRole("button", { name: "View project" }).click();
  await page.getByRole("link", { name: "Case study" }).click();
  await expect(page).toHaveURL(/\/projects\/credit-risk$/);
  await expect(
    page.getByRole("heading", { name: "My contribution & project context" }),
  ).toBeVisible();
  await page.getByRole("button", { name: /Enlarge:/ }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await page.getByRole("link", { name: "Back to projects" }).click();
  await expect(page.locator(".project-card").first()).toBeVisible();
  expect(await page.locator(".project-card").count()).toBeGreaterThanOrEqual(3);
  await expect(page.locator('a[href="/resume"]')).toHaveCount(0);
  const removed = await page.goto("/resume");
  expect(removed?.status()).toBe(404);
});
test("elo opens from the collection with its roadmap and live demo", async ({
  page,
}) => {
  await page.goto("/projects");
  await page.getByRole("link", { name: "elo", exact: true }).click();
  await expect(page).toHaveURL(/\/projects\/elo$/);
  await expect(page.getByRole("link", { name: /Live demo/ })).toHaveAttribute(
    "href",
    "https://elocareers.com",
  );
  const cover = page.locator(".case-cover img");
  await cover.evaluate((image: HTMLImageElement) => image.decode());
  await expect(cover).toHaveAttribute("src", /elo-roadmap\.png/);
});
test("all case studies render and missing slugs return 404", async ({
  page,
}) => {
  await page.goto("/projects");
  const links = await page
    .locator(".project-card h3 a")
    .evaluateAll((items) => items.map((a) => a.getAttribute("href")!));
  for (const link of links) {
    const slug = link.split("/").pop();
    const response = await page.goto(link);
    expect(response?.status()).toBe(200);
    await expect(page.locator("#overview")).toBeVisible();
    await expect(page.locator("#evidence")).toHaveCount(0);
    const anchors = await page
      .locator('.case-aside a[href^="#"]')
      .evaluateAll((items) => items.map((item) => item.getAttribute("href")!));
    expect(anchors).toContain("#overview");
    for (const anchor of anchors)
      await expect(page.locator(".prose").locator(anchor)).toBeVisible();
    if (!slug?.startsWith("github-"))
      await expect(page.locator("#next")).toHaveText("Further development");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
    if (slug === "travel-booking")
      await page.screenshot({
        path: `test-results/case-study-${test.info().project.name}.png`,
        fullPage: true,
      });
  }
  const excluded = await page.goto("/projects/meal-planning");
  expect(excluded?.status()).toBe(404);
  const missing = await page.goto("/projects/not-a-project");
  expect(missing?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "This page took",
  );
});
test("layout fits the viewport, contact works, and phone is absent", async ({
  page,
}) => {
  await page.goto("/");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await expect(
    page.getByRole("link", { name: "Email me", exact: false }),
  ).toHaveAttribute("href", "mailto:changjieruibryan@gmail.com");
  await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
  await expect(page.locator("body")).not.toContainText(
    /\+65[\s-]?\d{4}[\s-]?\d{4}/,
  );
  const experience = page.locator("#experience");
  await expect(experience.getByRole("button")).toHaveCount(4);
  await experience.getByRole("button", { name: /SportsFinder/ }).click();
  await expect(
    page.getByRole("dialog", { name: "SportsFinder" }),
  ).toContainText("50,000");
  await page.keyboard.press("Escape");
  await expect(page.locator(".intro")).toBeHidden();
  await page.screenshot({
    path: `test-results/home-${test.info().project.name}.png`,
    fullPage: true,
  });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.screenshot({
    path: `test-results/home-viewport-${test.info().project.name}.png`,
  });
});

test("opening montage ends in under two seconds and stays closed on return", async ({
  page,
}) => {
  await page.addInitScript(() => {
    document.addEventListener("animationstart", (e) => {
      if (e.animationName === "open-skyline") {
        const intro = e.target as HTMLElement;
        const duration = intro
          .getAnimations()[0]
          ?.effect?.getComputedTiming().endTime;
        document.documentElement.dataset.introDuration = String(duration);
      }
    });
  });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute(
    "data-intro-duration",
    /^[1-9]/,
  );
  expect(
    Number(await page.locator("html").getAttribute("data-intro-duration")),
  ).toBeLessThan(2000);
  await expect(page.locator(".intro")).toBeHidden({ timeout: 2500 });
  await expect(page.locator(".monogram")).toBeVisible();
  await page.getByRole("button", { name: "Projects", exact: true }).click();
  const projects = page.getByRole("dialog", { name: "Projects" });
  await expect(
    projects.getByRole("link", { name: "elo", exact: true }),
  ).toBeVisible();
  await projects.getByRole("link", { name: "elo", exact: true }).click();
  await expect(page).toHaveURL(/projects\/elo$/);
  await page.getByRole("link", { name: "Bryan Chang", exact: true }).click();
  await expect(page.locator(".intro")).toHaveCount(0);
});
test("reduced motion skips the intro and About keeps the profile", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".intro")).toBeHidden();
  await page.getByRole("button", { name: "About", exact: true }).click();
  const about = page.getByRole("dialog", { name: "About" });
  await expect(about).toContainText("I’m studying Information Systems at SMU");
  await expect(about).toContainText("playing tennis");
  await about
    .getByRole("img", { name: "Bryan Chang" })
    .evaluate((img: HTMLImageElement) => img.decode());
  await page.keyboard.press("Escape");
  await expect(about).toBeHidden();
});
