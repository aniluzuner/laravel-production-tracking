import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { e2eEnv, E2E_DB_PATH } from './env.js';

/**
 * Her test koşusundan önce E2E veritabanını sıfırdan oluşturur ve test
 * kullanıcılarını yükler. Yalnızca database/e2e.sqlite dosyasını siler.
 */
export default async function globalSetup() {
  fs.mkdirSync(path.dirname(E2E_DB_PATH), { recursive: true });
  fs.rmSync(E2E_DB_PATH, { force: true });
  fs.writeFileSync(E2E_DB_PATH, '');

  const env = { ...process.env, ...e2eEnv };
  const artisan = (args) =>
    execFileSync('php', ['artisan', ...args], { stdio: 'inherit', env });

  artisan(['migrate', '--force']);
  artisan(['db:seed', '--class=Database\\Seeders\\E2ETestUsersSeeder', '--force']);
}
