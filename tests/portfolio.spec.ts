import { test, expect } from "@playwright/test";
import { projects, contacts } from "../src/projects";

test("Буквы заголовка окрашиваются при наведении и на стыке", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const title = page.getByRole("heading", { name: "krunpy" });
  const letters = title.locator(".intro-letter");
  await expect(letters).toHaveCount(6);

  const coordinates = await title.evaluate((heading) => {
    const rect = heading.getBoundingClientRect();
    const spans = heading.querySelectorAll<HTMLElement>(".intro-letter");
    const letter = spans[2];
    return {
      center: rect.left + letter.offsetLeft + letter.offsetWidth / 2,
      boundary: rect.left + (letter.offsetLeft + letter.offsetWidth + spans[3].offsetLeft) / 2,
      y: rect.top + rect.height / 2,
    };
  });

  const colors = () => letters.evaluateAll((elements) => elements.map((element) => getComputedStyle(element).color));
  const initial = await colors();
  await page.mouse.move(coordinates.center, coordinates.y);
  await expect.poll(async () => (await colors())[2]).not.toBe(initial[2]);
  await expect.poll(() => letters.nth(2).evaluate((element) => getComputedStyle(element).transform)).not.toBe("matrix(1, 0, 0, 1, 0, 0)");
  await expect.poll(async () => (await colors())[3]).toBe(initial[3]);

  await page.mouse.move(coordinates.boundary, coordinates.y);
  await expect.poll(async () => (await colors())[3]).not.toBe(initial[3]);
  await expect.poll(async () => (await colors())[2]).not.toBe(initial[2]);
  await expect.poll(async () => (await colors())[0]).toBe(initial[0]);

  await page.mouse.move(0, 0);
  await expect.poll(colors).toEqual(initial);
});

test("Проекты, переключатель вида и контакты", async ({page}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: async (text: string) => sessionStorage.setItem("clipboard", text) },
    });
  });
  await page.goto("/");
  await page.getByRole("link", { name: "Смотреть проекты" }).click();
  await expect(page.locator("#projects h2")).toBeInViewport();
  await page.getByRole("button", { name: "Список" }).click();
  await expect(page.locator(".compact article h3")).toHaveText([
    "Moodila", "Дети Апофеоза", "ScanINN", "F1 Notify Bot",
  ]);
  for (const project of projects) {
    const card = page.locator("article." + project.slug);
    await expect(card.getByRole("link", {name: "О проекте " + project.name})).toHaveAttribute("href", "/projects/" + project.slug + "/");
    await expect(card.locator(".text-link")).toHaveAttribute("href", project.product?.url ?? project.repo);
  }
  await page.getByRole("button", { name: "Карточки" }).click();
  await page.locator("nav").getByText("Контакты").click();
  await expect(page.locator("footer h2")).toBeInViewport();
  await expect(page.getByRole("link", {name: contacts.email})).toHaveAttribute("href", "mailto:" + contacts.email);
  await expect(page.getByText("@krunpy")).toHaveAttribute("href", contacts.telegram);
  await expect(page.getByText("krunpy0")).toHaveAttribute("href", contacts.github);
  await page.getByRole("button", {name: "Скопировать почту"}).click();
  await expect(page.getByRole("status")).toHaveText("Адрес скопирован");
  expect(await page.evaluate(() => sessionStorage.getItem("clipboard"))).toBe(contacts.email);
  await page.getByText("Наверх").click();
  await expect(page.locator("h1")).toBeInViewport();
});

test("Фокус клавиатуры остаётся видимым во время навигации", async ({page}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const stops = await page.locator("a:visible:not([tabindex='-1']), button:visible").count();
  for (let index = 0; index < stops; index++) {
    await page.keyboard.press("Tab");
    const focused = page.locator(":focus");
    await expect(focused).toBeInViewport();
    await expect.poll(() => focused.evaluate(el => {
      const rect = el.getBoundingClientRect();
      const hit = document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2);
      return el.contains(hit);
    })).toBe(true);
  }
});

for (const project of projects) {
  test(project.name + " — галерея, ссылки, возврат", async ({page}) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("response", (response) => {
      if (response.status() >= 400) errors.push(response.status() + " " + response.url());
    });
    await page.goto("/");
    await page.getByRole("link", {name: "О проекте " + project.name}).click();
    await expect(page.locator("h1")).toHaveText(project.name);
    await expect(page.locator(".summary a[href='" + project.repo + "']")).toBeVisible();
    if (project.product) await expect(page.locator(".summary .btn--primary")).toHaveAttribute("href", project.product.url);
    const image = page.locator(".current-slide img");
    const videoSlide = project.slides[0].video;
    const viewer = page.getByRole("dialog");
    if (videoSlide) {
      await page.getByRole("button", {name: "Воспроизвести видео"}).click();
      const video = viewer.locator("video");
      await expect(video).toHaveAttribute("src", videoSlide);
      await expect.poll(() => video.evaluate(el => (el as HTMLVideoElement).currentTime)).toBeGreaterThan(0);
      await page.keyboard.press("Escape");
      await expect(page.locator("video")).toHaveCount(0);
    }
    for (const slide of project.slides) {
      await expect(image).toHaveAttribute("src", slide.src);
      await expect.poll(() => image.evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
      await page.getByRole("button", {name: videoSlide ? "Следующий слайд" : "Следующий скриншот"}).click();
    }
    await expect(image).toHaveAttribute("src", project.slides[0].src);
    await page.keyboard.press("ArrowLeft");
    await expect(image).toHaveAttribute("src", project.slides.at(-1)!.src);
    await page.getByRole("button", {name: "Развернуть скриншот"}).click();
    await expect(viewer).toBeVisible();
    await viewer.getByRole("button", {name: "Увеличить"}).click();
    await expect(viewer.locator(".zoom")).toHaveCount(1);
    await page.keyboard.press("ArrowRight");
    if (videoSlide) {
      await expect(viewer.locator("video")).toHaveAttribute("src", videoSlide);
    } else {
      await expect(viewer.locator("img")).toHaveAttribute("src", project.slides[0].src);
    }
    await page.keyboard.press("Escape");
    await expect(viewer).not.toBeVisible();
    await page.locator(".next-project").click();
    const next = projects[(projects.indexOf(project) + 1) % projects.length];
    await expect(page.locator("h1")).toHaveText(next.name);
    await expect(image).toHaveAttribute("src", next.slides[0].src);
    await page.getByRole("link", {name: "Все проекты"}).click();
    await expect(page.locator("#projects h2")).toBeInViewport();
    expect(errors).toEqual([]);
  });
}

test("Мобильное меню и свайп", async ({page}) => {
  await page.setViewportSize({width: 390, height: 844});
  await page.goto("/");
  const toggle = page.getByRole("button", {name: "Открыть меню"});
  await toggle.click();
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await toggle.click();
  await page.getByRole("navigation").getByText("Проекты").click();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator("#projects h2")).toBeInViewport();
  await page.getByRole("link", {name: "О проекте Moodila"}).click();
  const slide = page.locator(".current-slide");
  const box = (await slide.boundingBox())!;
  const cdp = await page.context().newCDPSession(page);
  const y = box.y + box.height / 2;
  await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: 280, y }] });
  await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: 80, y }] });
  await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await expect(slide.locator("img")).toHaveAttribute("src", projects[0].slides[1].src);
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await slide.click();
  await page.getByRole("button", {name: "Увеличить"}).click();
  await expect.poll(() => page.locator(".viewer-scroll").evaluate(el => el.scrollTop)).toBeGreaterThan(0);
  await page.getByRole("button", {name: "Закрыть просмотр"}).click();
  await toggle.click();
  await page.getByRole("navigation").getByText("Обо мне").click();
  await expect(page.locator("#about h2")).toBeInViewport();
});

test("Адаптивность страниц на ширинах от 320 до 1920", async ({page}) => {
  for (const route of ["/", ...projects.map(({slug}) => "/projects/" + slug + "/")]) {
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    for (const width of [320, 360, 375, 390, 430, 720, 721, 768, 820, 860, 1024, 1280, 1440, 1920]) {
      await page.setViewportSize({width, height: 900});
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      expect(overflow, route + " при ширине " + width).toBe(0);
    }
  }
});

test("Language persists across pages and reloads", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 780 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const toggle = page.locator(".language-switch");
  await toggle.click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("#about strong").first()).toContainText("Go");
  await expect(page.locator("main")).not.toContainText(/[а-яё]/i);
  await page.getByLabel("About Moodila").click();
  await expect(page).toHaveURL(/projects\/moodila\/$/);
  await page.reload();
  await expect(page.getByText("My role")).toBeVisible();
  await toggle.click();
  await expect(page.locator("html")).toHaveAttribute("lang", "ru");
  await expect(page.locator(".tagline")).toHaveText(projects[0].tagline);
});
