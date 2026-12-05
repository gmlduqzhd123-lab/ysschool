import { test, expect, type Page } from '@playwright/test';

// Fails the test on uncaught page errors (hydration crashes, runtime exceptions).
function trackPageErrors(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));
  return errors;
}

const ROUTES: Array<{ path: string; heading: RegExp }> = [
  { path: '/', heading: /엽쌤스쿨/ },
  { path: '/showcase', heading: /./ },
  { path: '/library', heading: /./ },
  { path: '/materials', heading: /./ },
  { path: '/training', heading: /./ },
  { path: '/portfolio', heading: /./ },
  { path: '/blog', heading: /교육 이야기/ },
  { path: '/playground', heading: /./ },
  { path: '/sitemap-hub', heading: /./ },
  { path: '/training/ai-lesson-design-2026', heading: /AI 활용 수업 설계/ },
];

test.describe('주요 페이지 렌더링', () => {
  // 외부 썸네일(Unsplash·YES24 등) 다운로드 속도에 테스트가 좌우되지 않도록,
  // 모든 이미지의 load 이벤트 대신 HTML 파싱 완료 + 화면 렌더링(h1 노출)을 기준으로 검사합니다.
  test.describe.configure({ timeout: 45_000 });

  for (const route of ROUTES) {
    test(`${route.path} 정상 렌더링`, async ({ page }) => {
      const errors = trackPageErrors(page);
      const response = await page.goto(route.path, { waitUntil: 'domcontentloaded' });
      expect(response?.status(), `${route.path} HTTP status`).toBe(200);
      await expect(page.locator('h1').first()).toBeVisible();
      await expect(page.locator('h1').first()).toHaveText(route.heading);
      expect(errors, `${route.path} uncaught errors`).toEqual([]);
    });
  }

  test('/morning 전자칠판 데스크 렌더링', async ({ page }) => {
    const errors = trackPageErrors(page);
    const response = await page.goto('/morning', { waitUntil: 'domcontentloaded' });
    expect(response?.status()).toBe(200);
    await expect(page.getByRole('heading', { name: '오늘의 아침 알림판' })).toBeVisible();
    expect(errors).toEqual([]);
  });
});

test('없는 주소는 404 안내 페이지를 보여준다', async ({ page }) => {
  const response = await page.goto('/this-page-does-not-exist', { waitUntil: 'domcontentloaded' });
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: '페이지를 찾을 수 없어요' })).toBeVisible();
});

test('통합 검색 모달: Ctrl+K로 열리고 포커스가 갇히며 ESC로 닫힌 뒤 포커스가 돌아온다', async ({ page }) => {
  await page.goto('/blog', { waitUntil: 'load' });
  const trigger = page.getByRole('button', { name: '통합 검색 열기' }).first();
  await expect(trigger).toBeVisible();
  await trigger.focus();
  await page.keyboard.press('Control+k');

  const dialog = page.getByRole('dialog', { name: '사이트 스마트 통합 검색' });
  await expect(dialog).toBeVisible();

  // Tab을 여러 번 눌러도 포커스가 모달 밖으로 나가지 않아야 한다
  for (let i = 0; i < 25; i++) await page.keyboard.press('Tab');
  const focusInside = await page.evaluate(() => {
    const dlg = document.querySelector('[role="dialog"][aria-label="사이트 스마트 통합 검색"]');
    return Boolean(dlg && dlg.contains(document.activeElement));
  });
  expect(focusInside).toBe(true);

  // 배경은 inert 처리되어야 한다
  const headerInert = await page.evaluate(() => Boolean(document.querySelector('header')?.closest('[inert]')));
  expect(headerInert).toBe(true);

  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
  const inertLeft = await page.evaluate(() => document.querySelectorAll('[data-ys-inert]').length);
  expect(inertLeft).toBe(0);
});

test('QR 버튼: 서브페이지에서 현재 페이지 QR이 생성된다', async ({ page }) => {
  await page.goto('/library', { waitUntil: 'load' });
  await page.getByRole('button', { name: '교실 도구 및 화면 설정 열기' }).click();
  await page.getByRole('button', { name: 'QR 코드로 접속' }).first().click();

  const dialog = page.getByRole('dialog', { name: /카메라로 찍어서 들어와요/ });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('button', { name: '현재 페이지 QR' })).toBeVisible();
  await expect(dialog.locator('img[src^="data:image/png"]')).toBeVisible();
  await expect(dialog).toContainText('/library');

  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
});

test('포트폴리오 수상 내역: 12건의 상장이 정렬 렌더링되고 확대 모달이 동작한다', async ({ page }) => {
  await page.goto('/portfolio#hall-of-fame', { waitUntil: 'load' });
  const section = page.locator('#hall-of-fame');
  await expect(section).toBeVisible();

  const cards = section.locator('button[aria-label*="크게 보기"]');
  await expect(cards).toHaveCount(12);

  await cards.first().click();
  const dialog = page.getByRole('dialog', { name: /INAI International AI Awards/ });
  await expect(dialog).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
});

test('포트폴리오 교육 자료실: 맞춤 제작 6종 WebP 썸네일이 모두 정상 로드된다', async ({ page }) => {
  await page.goto('/portfolio#edu-archive', { waitUntil: 'load' });
  const section = page.locator('#edu-archive');
  await expect(section).toBeVisible();

  const imgs = section.locator('img');
  await expect(imgs).toHaveCount(6);
  for (let i = 0; i < 6; i++) {
    const img = imgs.nth(i);
    await img.scrollIntoViewIfNeeded();
    await expect(img).toBeVisible();
    await expect
      .poll(async () => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0))
      .toBe(true);
  }
});

test('공유 미리보기: 서브페이지에 페이지별 og:image가 있다', async ({ page, request }) => {
  await page.goto('/library', { waitUntil: 'domcontentloaded' });
  const ogImage = await page.locator('meta[property="og:image"]').first().getAttribute('content');
  expect(ogImage).toContain('/library/opengraph-image');

  const imagePath = new URL(ogImage!).pathname + new URL(ogImage!).search;
  const res = await request.get(imagePath);
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('image/png');
});

test('RSS 피드가 유효한 XML을 반환한다', async ({ request }) => {
  const res = await request.get('/rss.xml');
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('application/rss+xml');
  const body = await res.text();
  expect(body).toContain('<rss version="2.0"');
  expect((body.match(/<item>/g) || []).length).toBeGreaterThan(10);
});
