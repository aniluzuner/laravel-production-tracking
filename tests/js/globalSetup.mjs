// Tarih testlerinin saat dilimine bağlı olmaması için TZ sabitlenir.
// Bu, testler başlamadan önce çalışır ve worker process'lere de miras kalır.
export default async function globalSetup() {
  process.env.TZ = 'UTC';
}
