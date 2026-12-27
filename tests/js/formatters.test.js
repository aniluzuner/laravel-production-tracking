import {
  formatElapsedTime,
  formatDateTimeTR,
  formatDateDMY,
} from '../../resources/js/utils/formatters.js';

describe('formatElapsedTime', () => {
  it.each([
    [0, '0 saniye'],
    [1, '1 saniye'],
    [59, '59 saniye'],
    [60, '1 dakika 0 saniye'],
    [61, '1 dakika 1 saniye'],
    [3599, '59 dakika 59 saniye'],
    [3600, '1 saat 0 dakika 0 saniye'],
    [3725, '1 saat 2 dakika 5 saniye'],
    [90061, '25 saat 1 dakika 1 saniye'],
  ])('%i saniyeyi "%s" olarak biçimlendirir', (seconds, expected) => {
    expect(formatElapsedTime(seconds)).toBe(expected);
  });

});

describe('formatDateTimeTR', () => {
  it('ISO tarihini Türkçe ay adıyla ve saatle yazar', () => {
    expect(formatDateTimeTR('2026-01-05T10:30:00')).toBe('5 Ocak 2026 10:30');
  });

  it('gece yarısını 00:00 olarak gösterir (12 saat yerine 24 saat)', () => {
    expect(formatDateTimeTR('2026-03-09T00:00:00')).toBe('9 Mart 2026 00:00');
  });

  it('virgül ayracını kaldırır', () => {
    expect(formatDateTimeTR('2026-12-27T15:45:00')).not.toContain(',');
  });

  it('geçersiz tarihte "Invalid Date" döner', () => {
    expect(formatDateTimeTR('bu bir tarih değil')).toBe('Invalid Date');
  });
});

describe('formatDateDMY', () => {
  it('YYYY-MM-DD tarihini DD/MM/YYYY yapar', () => {
    expect(formatDateDMY('2026-03-09')).toBe('09/03/2026');
  });

  it('ay ve gün başındaki sıfırları korur', () => {
    expect(formatDateDMY('2025-01-01')).toBe('01/01/2025');
  });
});
