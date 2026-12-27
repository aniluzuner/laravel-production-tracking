import { expect } from '@playwright/test';
import { E2E_PASSWORD } from './env.js';

/**
 * Giriş formunu doldurup gönderir. Kullanıcı adı ve şifre alanları
 * placeholder metinleriyle bulunur (login.blade.php).
 */
export async function login(page, username, password = E2E_PASSWORD) {
  await page.goto('/login');
  await page.getByPlaceholder('Kullanıcı Adı').fill(username);
  await page.getByPlaceholder('Şifre').fill(password);
  await page.getByRole('button', { name: 'Giriş Yap' }).click();
}

/** Giriş yapılmış olduğunu, Üretim Listesi sayfasında olduğunu doğrular. */
export async function expectLoggedInAsProductionPage(page) {
  await expect(page).toHaveURL(/\/uretim$/);
  await expect(page.getByRole('heading', { name: 'Üretim Listesi' })).toBeVisible();
}

/** Yan menüdeki bir bağlantının görünürlüğünü kontrol eder. */
export function sidebarLink(page, label) {
  return page.locator('aside.main-sidebar nav').getByRole('link', { name: label });
}
