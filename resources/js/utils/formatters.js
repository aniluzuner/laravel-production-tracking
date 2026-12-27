/**
 * Saf (DOM'dan bağımsız) biçimlendirme yardımcıları.
 *
 * Bu fonksiyonlar daha önce layouts/main.blade.php ve stok/liste.blade.php
 * içinde satır içi <script> olarak tanımlıydı. Jest ile test edilebilmeleri
 * için buraya taşındı.
 */

/**
 * Saniye cinsinden süreyi "1 saat 2 dakika 5 saniye" biçiminde yazar.
 * @param {number} seconds
 * @returns {string}
 */
export function formatElapsedTime(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;

  let result = '';

  if (hours > 0) result += `${hours} saat `;

  if (minutes > 0 || hours > 0) result += `${minutes} dakika `;

  result += `${remainingSeconds} saniye`;

  return result.trim();
}

/**
 * ISO tarih metnini Türkçe, "5 Ocak 2026 10:30" biçiminde yazar.
 * @param {string} isoDateString
 * @returns {string}
 */
export function formatDateTimeTR(isoDateString) {
  const date = new Date(isoDateString);

  const options = {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  };

  return date.toLocaleString('tr-TR', options).replace(',', '');
}

/**
 * "YYYY-MM-DD" biçimindeki tarihi "DD/MM/YYYY" biçimine çevirir.
 * @param {string} dateStr
 * @returns {string}
 */
export function formatDateDMY(dateStr) {
  const [year, month, day] = dateStr.split('-');
  return `${day}/${month}/${year}`;
}
