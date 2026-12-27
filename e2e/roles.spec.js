import { test, expect } from '@playwright/test';
import { login, sidebarLink } from './helpers.js';
import { E2E_USERS } from './env.js';

/**
 * Yan menü bağlantıları rol bazlıdır (layouts/main.blade.php):
 *   Admin        -> Kullanıcılar, Üretim Listesi, Raporlar, Tüm Görevler
 *   Kontrolcü    -> Üretim Listesi, Tüm Görevler
 *   Denetleyici  -> Üretim Listesi, Raporlar
 *   Çalışan      -> (Üretim Listesi yok)
 */
test.describe('Rol bazlı yan menü', () => {
  test('Admin tüm yönetim bağlantılarını görür', async ({ page }) => {
    await login(page, E2E_USERS.admin);

    await expect(sidebarLink(page, 'Kullanıcılar')).toBeVisible();
    await expect(sidebarLink(page, 'Üretim Listesi')).toBeVisible();
    await expect(sidebarLink(page, 'Raporlar')).toBeVisible();
    await expect(sidebarLink(page, 'Tüm Görevler')).toBeVisible();
  });

  test('Kontrolcü Kullanıcılar ve Raporlar bağlantılarını görmez', async ({ page }) => {
    await login(page, E2E_USERS.kontrolcu);

    await expect(sidebarLink(page, 'Üretim Listesi')).toBeVisible();
    await expect(sidebarLink(page, 'Tüm Görevler')).toBeVisible();
    await expect(sidebarLink(page, 'Kullanıcılar')).toHaveCount(0);
    await expect(sidebarLink(page, 'Raporlar')).toHaveCount(0);
  });

  test('Denetleyici Raporlar\'ı görür ama Tüm Görevler\'i görmez', async ({ page }) => {
    await login(page, E2E_USERS.denetleyici);

    await expect(sidebarLink(page, 'Üretim Listesi')).toBeVisible();
    await expect(sidebarLink(page, 'Raporlar')).toBeVisible();
    await expect(sidebarLink(page, 'Tüm Görevler')).toHaveCount(0);
    await expect(sidebarLink(page, 'Kullanıcılar')).toHaveCount(0);
  });

  test('Çalışan yönetim menülerini ve Üretim Listesi\'ni görmez', async ({ page }) => {
    await login(page, E2E_USERS.calisan);

    await expect(page.getByText(`Kullanıcı: ${E2E_USERS.calisan}`)).toBeVisible();
    await expect(sidebarLink(page, 'Üretim Listesi')).toHaveCount(0);
    await expect(sidebarLink(page, 'Kullanıcılar')).toHaveCount(0);
    await expect(sidebarLink(page, 'Raporlar')).toHaveCount(0);
    await expect(sidebarLink(page, 'Tüm Görevler')).toHaveCount(0);
  });
});

test.describe('Rol bazlı sayfa erişimi', () => {
  test('Admin Kullanıcılar sayfasını açabilir', async ({ page }) => {
    await login(page, E2E_USERS.admin);
    await sidebarLink(page, 'Kullanıcılar').click();

    await expect(page).toHaveURL(/\/calisanlar$/);
    await expect(page.locator('#users-table')).toBeVisible();
  });

  test('Denetleyici Raporlar sayfasını açabilir', async ({ page }) => {
    await login(page, E2E_USERS.denetleyici);
    await sidebarLink(page, 'Raporlar').click();

    await expect(page).toHaveURL(/\/raporlar$/);
    await expect(page.getByRole('heading', { name: 'Raporlar' })).toBeVisible();
  });
});
