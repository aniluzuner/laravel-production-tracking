import { execFileSync } from 'node:child_process';
import { e2eEnv, E2E_DB } from './env.js';

/**
 * Her koşudan önce E2E veritabanını sıfırdan kurar (migrate:fresh) ve test
 * kullanıcılarını yükler.
 *
 * migrate:fresh tüm tabloları siler; bu yüzden yanlış bir veritabanına
 * bağlanmamak için adının "e2e" veya "test" içerdiği doğrulanır.
 */
export default async function globalSetup() {
  if (!/e2e|test/i.test(E2E_DB.database)) {
    throw new Error(
      `Güvenlik kontrolü: "${E2E_DB.database}" bir test veritabanı gibi görünmüyor. ` +
        'E2E_DB_DATABASE ortam değişkenini "e2e" içeren bir ad olarak ayarlayın.'
    );
  }

  const env = { ...process.env, ...e2eEnv };
  const artisan = (args) =>
    execFileSync('php', ['artisan', ...args], { stdio: 'inherit', env });

  artisan(['migrate:fresh', '--force']);
  artisan(['db:seed', '--class=Database\\Seeders\\E2ETestUsersSeeder', '--force']);
}
