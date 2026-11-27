import { expect, type Page, type TestInfo } from '@playwright/test';

export async function openAtViewport(page: Page, url: string, width: number) {
  await page.setViewportSize({ width, height: 844 });
  await page.goto(url);
  await page.evaluate(() => {
    document.activeElement?.blur();
    window.scrollTo(0, 0);
  });
}

export async function expectElementsWithinViewport(
  page: Page,
  selectors: string[],
) {
  const report = await page.evaluate((requiredSelectors) => {
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const violations: string[] = [];

    if (document.documentElement.scrollWidth > viewportWidth) {
      violations.push(
        `Document scrollWidth ${document.documentElement.scrollWidth}px exceeds viewport width ${viewportWidth}px`,
      );
    }

    for (const selector of requiredSelectors) {
      const element = document.querySelector(selector);
      if (!element) {
        violations.push(`Missing required element: ${selector}`);
        continue;
      }

      const rect = element.getBoundingClientRect();
      const style = window.getComputedStyle(element);
      const visible =
        rect.width > 0 &&
        rect.height > 0 &&
        style.display !== 'none' &&
        style.visibility !== 'hidden';

      if (!visible) {
        violations.push(`${selector} is not visible`);
      } else if (
        rect.left < 0 ||
        rect.top < 0 ||
        rect.right > viewportWidth ||
        rect.bottom > viewportHeight
      ) {
        violations.push(
          `${selector} is outside viewport: x=${rect.x.toFixed(1)}, y=${rect.y.toFixed(1)}, width=${rect.width.toFixed(1)}, height=${rect.height.toFixed(1)}`,
        );
      }
    }

    return { viewportWidth, viewportHeight, violations };
  }, selectors);

  expect(
    report.violations,
    `Responsive layout violations at ${report.viewportWidth}x${report.viewportHeight}:\n${report.violations.join('\n')}`,
  ).toEqual([]);
}

export async function attachFailureScreenshot(
  page: Page,
  testInfo: TestInfo,
) {
  if (testInfo.status !== testInfo.expectedStatus) {
    await testInfo.attach('responsive-layout-failure', {
      body: await page.screenshot(),
      contentType: 'image/png',
    });
  }
}
