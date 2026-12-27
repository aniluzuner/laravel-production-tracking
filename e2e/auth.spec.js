import { test, expect } from '@playwright/test';
import { login, expectLoggedInAsProductionPage } from './helpers.js';
import { E2E_USERS, E2E_PASSWORD } from './env.js';

test.describe('Kimlik doğrulama', () => {
  test('giriş sayfası formu ve başlığı gösterir', async ({ page }) => {
    await page.goto('/login');

    await expect(page).toHaveTitle('Yazaroğlu Elektronik');
    await expect(page.getByPlaceholder('Kullanıcı Adı')).toBeVisible();
    await expect(page.getByPlaceholder('Şifre')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Giriş Yap' })).toBeVisible();
  });

  test('yanlış şifreyle giriş hata mesajı gösterir ve oturum açmaz', async ({ page }) => {
    await login(page, E2E_USERS.admin, 'yanlis-sifre');

    await expect(page).toHaveURL(/\/login$/);
    await expect(page.getByText('Kullanıcı adı ya da şifre yanlış!')).toBeVisible();
  });

  test('var olmayan kullanıcıyla giriş hata verir', async ({ page }) => {
    await login(page, 'boyle_bir_kullanici_yok', E2E_PASSWORD);

    await expect(page.getByText('Kullanıcı adı ya da şifre yanlış!')).toBeVisible();
  });

  test('boş formla gönderim giriş sayfasında kalır', async ({ page }) => {
    await page.goto('/login');
    await page.getByRole('button', { name: 'Giriş Yap' }).click();

    await expect(page).toHaveURL(/\/login$/);
  });

  test('geçerli bilgilerle giriş Üretim Listesi sayfasına yönlendirir', async ({ page }) => {
    await login(page, E2E_USERS.admin);

    await expectLoggedInAsProductionPage(page);
    await expect(page.getByText(`Kullanıcı: ${E2E_USERS.admin}`)).toBeVisible();
  });

  test('çıkış yapınca oturum kapanır ve korumalı sayfalar giriş sayfasına yönlendirir', async ({ page }) => {
    await login(page, E2E_USERS.admin);
    await expectLoggedInAsProductionPage(page);

    await page.getByRole('link', { name: /Çıkış Yap/ }).click();
    await expect(page).toHaveURL(/\/$|\/login$/);

    await page.goto('/uretim');
    await expect(page).toHaveURL(/\/login$/);
  });

  test('giriş yapmadan korumalı sayfaya gidilince login\'e yönlendirilir', async ({ page }) => {
    await page.goto('/uretim');

    await expect(page).toHaveURL(/\/login$/);
  });
});
