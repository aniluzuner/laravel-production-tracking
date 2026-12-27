import path from 'node:path';

export const E2E_PORT = Number(process.env.E2E_PORT ?? 8000);
export const E2E_BASE_URL = `http://127.0.0.1:${E2E_PORT}`;

/**
 * Testlerin kullandığı MySQL veritabanı. Bu veritabanının tabloları her koşuda
 * silinip yeniden oluşturulur; bu yüzden adında "e2e" geçmesi zorunludur
 * (global-setup.js bunu kontrol eder). Geliştirme veritabanını kullanmayın.
 */
export const E2E_DB = {
  host: process.env.E2E_DB_HOST ?? '127.0.0.1',
  port: process.env.E2E_DB_PORT ?? '3306',
  database: process.env.E2E_DB_DATABASE ?? 'production_tracking_e2e',
  username: process.env.E2E_DB_USERNAME ?? 'root',
  password: process.env.E2E_DB_PASSWORD ?? '',
};

// Laravel, process ortam değişkenlerini .env dosyasından önce okur; buradaki
// değerler .env'i geçersiz kılar.
export const e2eEnv = {
  APP_ENV: 'testing',
  APP_DEBUG: 'true',
  DB_CONNECTION: 'mysql',
  DB_HOST: E2E_DB.host,
  DB_PORT: E2E_DB.port,
  DB_DATABASE: E2E_DB.database,
  DB_USERNAME: E2E_DB.username,
  DB_PASSWORD: E2E_DB.password,
  SESSION_DRIVER: 'file',
  CACHE_STORE: 'file',
  QUEUE_CONNECTION: 'sync',
  MAIL_MAILER: 'array',
  BROADCAST_CONNECTION: 'log',
  BCRYPT_ROUNDS: '4',
};

export const E2E_PASSWORD = 'Test1234!';

export const E2E_USERS = {
  admin: 'e2e_admin',
  kontrolcu: 'e2e_kontrolcu',
  denetleyici: 'e2e_denetleyici',
  calisan: 'e2e_calisan',
};
