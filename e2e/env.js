import path from 'node:path';

// Testler, geliştirme veritabanına dokunmasın diye ayrı bir SQLite dosyası kullanır.
export const E2E_DB_PATH = path.resolve('database', 'e2e.sqlite');
export const E2E_PORT = Number(process.env.E2E_PORT ?? 8000);
export const E2E_BASE_URL = `http://127.0.0.1:${E2E_PORT}`;

// Laravel .env'den önce process ortam değişkenlerini okur; bu yüzden burada
// verilen değerler .env dosyasını geçersiz kılar.
export const e2eEnv = {
  APP_ENV: 'testing',
  APP_DEBUG: 'true',
  DB_CONNECTION: 'sqlite',
  DB_DATABASE: E2E_DB_PATH,
  SESSION_DRIVER: 'file',
  CACHE_STORE: 'file',
  QUEUE_CONNECTION: 'sync',
  MAIL_MAILER: 'array',
  BROADCAST_CONNECTION: 'log',
};

export const E2E_PASSWORD = 'Test1234!';

export const E2E_USERS = {
  admin: 'e2e_admin',
  kontrolcu: 'e2e_kontrolcu',
  denetleyici: 'e2e_denetleyici',
  calisan: 'e2e_calisan',
};
