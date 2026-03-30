import { describe, it, expect } from 'vitest';
import { formatCOP, formatDate, generateTxId } from '@/shared/utils/format';

describe('formatCOP', () => {
  it('should format zero', () => {
    expect(formatCOP(0)).toBe('$0');
  });

  it('should format amounts under 1000', () => {
    expect(formatCOP(500)).toBe('$500');
  });

  it('should format thousands with dot separator', () => {
    expect(formatCOP(1_000)).toBe('$1.000');
    expect(formatCOP(500_000)).toBe('$500.000');
  });

  it('should format millions', () => {
    expect(formatCOP(2_343_365)).toBe('$2.343.365');
    expect(formatCOP(12_343_365)).toBe('$12.343.365');
  });

  it('should truncate decimals (floor)', () => {
    expect(formatCOP(2_343_365.99)).toBe('$2.343.365');
    expect(formatCOP(999.9)).toBe('$999');
  });

  it('should handle exact boundary of 1000', () => {
    expect(formatCOP(999)).toBe('$999');
    expect(formatCOP(1_000)).toBe('$1.000');
  });
});

describe('formatDate', () => {
  it('should format a known date correctly', () => {
    const date = new Date(2026, 2, 16, 21, 34); // March index = 2
    expect(formatDate(date)).toBe('16/mar/2026 21:34');
  });

  it('should pad single-digit day and time', () => {
    const date = new Date(2026, 0, 5, 8, 4); // January = 0
    expect(formatDate(date)).toBe('05/ene/2026 08:04');
  });

  it('should use correct spanish month abbreviations for all months', () => {
    const months = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
    months.forEach((m, i) => {
      const d = new Date(2026, i, 1, 0, 0);
      expect(formatDate(d)).toContain(`/${m}/`);
    });
  });

  it('should pad midnight as 00:00', () => {
    const date = new Date(2026, 5, 15, 0, 0);
    expect(formatDate(date)).toBe('15/jun/2026 00:00');
  });
});

describe('generateTxId', () => {
  it('should return a numeric string', () => {
    const id = generateTxId();
    expect(/^\d+$/.test(id)).toBe(true);
  });

  it('should return a 7-digit ID (1_000_000 to 9_999_999)', () => {
    for (let i = 0; i < 20; i++) {
      const id = generateTxId();
      expect(id.length).toBe(7);
      expect(parseInt(id, 10)).toBeGreaterThanOrEqual(1_000_000);
      expect(parseInt(id, 10)).toBeLessThanOrEqual(9_999_999);
    }
  });
});

