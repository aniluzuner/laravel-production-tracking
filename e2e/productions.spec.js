import { test, expect } from '@playwright/test';
import { login, expectLoggedInAsProductionPage } from './helpers.js';
import { E2E_USERS } from './env.js';

test.describe('Üretim listesi', () => {
  test.beforeEach(async ({ page }) => {
    await login(page, E2E_USERS.admin);
    await expectLoggedInAsProductionPage(page);
  });

  test('tablo başlıklarını ve "Üretim Ekle" butonunu gösterir', async ({ page }) => {
    const table = page.locator('#uretim-table');

    await expect(table).toBeVisible();
    await expect(table.locator('thead')).toContainText('Üretim Başlığı');
    await expect(table.locator('thead')).toContainText('Stok Kodu');
    await expect(page.getByRole('button', { name: /Üretim Ekle/ })).toBeVisible();
  });

  test('Admin yeni üretim ekleyince listede görünür', async ({ page }) => {
    const title = `E2E Üretim ${Date.now()}`;
    const stockCode = `STK-${Date.now().toString().slice(-6)}`;

    await page.getByRole('button', { name: /Üretim Ekle/ }).click();

    const modal = page.locator('#modal-gorevEkle');
    await expect(modal).toBeVisible();

    await modal.locator('input[name="title"]').fill(title);
    await modal.locator('input[name="stock_code"]').fill(stockCode);

    await modal.getByRole('button', { name: 'Adım Ekle' }).click();
    await modal.locator('input[name="steps[0][step_title]"]').fill('Kesim');
    await modal.locator('input[name="steps[0][step_time]"]').fill('12.5');

    await modal.getByRole('button', { name: 'Kaydet' }).click();

    await expect(page).toHaveURL(/\/uretim$/);
    await expect(page.locator('#uretim-table')).toContainText(title);
    await expect(page.locator('#uretim-table')).toContainText(stockCode);
  });

  test('başlık boşken kayıt yapılamaz (sunucu doğrulaması)', async ({ page }) => {
    await page.getByRole('button', { name: /Üretim Ekle/ }).click();

    const modal = page.locator('#modal-gorevEkle');
    await modal.locator('input[name="stock_code"]').fill('STK-EMPTY');
    await modal.getByRole('button', { name: 'Adım Ekle' }).click();
    await modal.locator('input[name="steps[0][step_title]"]').fill('Adım');

    await modal.getByRole('button', { name: 'Kaydet' }).click();

    // Laravel doğrulama hatasıyla geri yönlendirir; kayıt oluşmamalıdır.
    await expect(page).toHaveURL(/\/uretim$/);
    await expect(page.locator('#uretim-table')).not.toContainText('STK-EMPTY');
  });
});
