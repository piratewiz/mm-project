import { describe, it, expect } from 'vitest';
import {
  validateBalance,
  validateLimits,
  validateDescription,
  isSearchQueryValid,
  filterBeneficiaries,
  DEFAULT_LIMITS,
} from '@/shared/utils/validators';

// ─── R3: validateBalance ──────────────────────────────────────────────────────

describe('validateBalance', () => {
  it('should return valid when amount + cost is less than balance', () => {
    // Arrange
    const amount = 500_000;
    const cost = 12_350;
    const balance = 2_343_365;
    // Act
    const result = validateBalance(amount, cost, balance);
    // Assert
    expect(result.valid).toBe(true);
    expect(result.error).toBeUndefined();
  });

  it('should return valid when amount + cost equals balance exactly (boundary)', () => {
    const cost = 12_350;
    const balance = 512_350;
    const amount = 500_000; // 500000 + 12350 === 512350
    expect(validateBalance(amount, cost, balance).valid).toBe(true);
  });

  it('should return invalid when amount + cost exceeds balance (saldo insuficiente)', () => {
    const result = validateBalance(2_400_000, 12_350, 2_343_365);
    expect(result.valid).toBe(false);
    expect(result.error).toContain('saldo disponible');
  });

  it('should return invalid when amount is zero (R3 – monto > 0)', () => {
    const result = validateBalance(0, 12_350, 2_343_365);
    expect(result.valid).toBe(false);
    expect(result.error).toContain('mayor a cero');
  });

  it('should return invalid when amount is negative', () => {
    const result = validateBalance(-100, 12_350, 2_343_365);
    expect(result.valid).toBe(false);
  });

  it('should return invalid when amount + cost exceeds balance by exactly 1 (boundary +1)', () => {
    // balance = 1000, cost = 0, amount = 1001
    const result = validateBalance(1_001, 0, 1_000);
    expect(result.valid).toBe(false);
  });
});

// ─── R5: validateLimits ───────────────────────────────────────────────────────

describe('validateLimits', () => {
  it('should return valid when amount is below all limits', () => {
    expect(validateLimits(100_000, DEFAULT_LIMITS).valid).toBe(true);
  });

  it('should return invalid and mention tipo when amount exceeds maxPerTransaction', () => {
    const result = validateLimits(DEFAULT_LIMITS.maxPerTransaction + 1, DEFAULT_LIMITS);
    expect(result.valid).toBe(false);
    expect(result.error).toContain('límite por transacción');
  });

  it('should return valid when amount equals maxPerTransaction exactly (boundary)', () => {
    expect(validateLimits(DEFAULT_LIMITS.maxPerTransaction, DEFAULT_LIMITS).valid).toBe(true);
  });

  it('should return invalid when amount exceeds dailyLimit', () => {
    const limits = { ...DEFAULT_LIMITS, maxPerTransaction: 10_000_000 };
    const result = validateLimits(DEFAULT_LIMITS.dailyLimit + 1, limits);
    expect(result.valid).toBe(false);
    expect(result.error).toContain('límite diario');
  });

  it('should return invalid when amount exceeds monthlyLimit', () => {
    const limits = {
      maxPerTransaction: 30_000_000,
      dailyLimit: 30_000_000,
      monthlyLimit: 20_000_000,
    };
    const result = validateLimits(25_000_000, limits);
    expect(result.valid).toBe(false);
    expect(result.error).toContain('límite mensual');
  });

  it('should use DEFAULT_LIMITS when no limits provided', () => {
    // Amount well within all defaults
    expect(validateLimits(500_000).valid).toBe(true);
  });
});

// ─── R6: validateDescription ─────────────────────────────────────────────────

describe('validateDescription', () => {
  it('should return valid for empty string (optional field)', () => {
    expect(validateDescription('').valid).toBe(true);
  });

  it('should return valid for a normal description', () => {
    expect(validateDescription('Pago arriendo').valid).toBe(true);
  });

  it('should return valid for allowed special characters (.,- tildes ñ)', () => {
    expect(validateDescription('García, pago-1').valid).toBe(true);
    expect(validateDescription('niño con ñ y tildes áéíóú').valid).toBe(true);
  });

  it('should return invalid for # even when the rest of the string is valid', () => {
    expect(validateDescription('Señor García, pago #1').valid).toBe(false);
  });

  it('should return valid for exactly 60 characters (boundary)', () => {
    const exactly60 = 'a'.repeat(60);
    expect(validateDescription(exactly60).valid).toBe(true);
  });

  it('should return invalid for 61 characters (boundary +1)', () => {
    const str61 = 'a'.repeat(61);
    const result = validateDescription(str61);
    expect(result.valid).toBe(false);
    expect(result.error).toContain('60 caracteres');
  });

  it('should return invalid for characters not in the allowed set (e.g. @, #, $)', () => {
    expect(validateDescription('pago@banco').valid).toBe(false);
    expect(validateDescription('ref#123').valid).toBe(false);
  });
});

// ─── R2: isSearchQueryValid ───────────────────────────────────────────────────

describe('isSearchQueryValid', () => {
  it('should return false for empty string', () => {
    expect(isSearchQueryValid('')).toBe(false);
  });

  it('should return false for 1-character query', () => {
    expect(isSearchQueryValid('a')).toBe(false);
  });

  it('should return false for 2-character query', () => {
    expect(isSearchQueryValid('Lu')).toBe(false);
  });

  it('should return true for exactly 3-character query (boundary)', () => {
    expect(isSearchQueryValid('Lup')).toBe(true);
  });

  it('should return true for longer queries', () => {
    expect(isSearchQueryValid('Leonardo')).toBe(true);
  });

  it('should trim whitespace when evaluating length', () => {
    expect(isSearchQueryValid('  ')).toBe(false);
  });
});

// ─── R2: filterBeneficiaries ─────────────────────────────────────────────────

const SAMPLE_BENEFICIARIES = [
  { id: '1', name: 'Leonardo Fabio Martínez', bank: 'Bancolombia', type: 'Ahorro' as const, numMasked: '***1', initials: 'LM', avatarBg: '', avatarFg: '' },
  { id: '2', name: 'Lupita López',             bank: 'Bancolombia', type: 'Ahorro' as const, numMasked: '***2', initials: 'LL', avatarBg: '', avatarFg: '' },
  { id: '3', name: 'Marco Paez',               bank: 'Davivienda',  type: 'Ahorro' as const, numMasked: '***3', initials: 'MP', avatarBg: '', avatarFg: '' },
];

describe('filterBeneficiaries', () => {
  it('should return entire list when query is empty (< 3 chars)', () => {
    const result = filterBeneficiaries(SAMPLE_BENEFICIARIES, '');
    expect(result).toHaveLength(3);
  });

  it('should return entire list when query is 2 chars (< 3 threshold)', () => {
    const result = filterBeneficiaries(SAMPLE_BENEFICIARIES, 'Lu');
    expect(result).toHaveLength(3);
  });

  it('should filter by name when query has 3+ chars (contains search)', () => {
    const result = filterBeneficiaries(SAMPLE_BENEFICIARIES, 'Mar');
    // case-insensitive: matches 'Marco Paez' and 'Leonardo Fabio Martínez' (via 'Mar' in 'Martínez')
    expect(result).toHaveLength(2);
  });

  it('should filter by bank when query matches bank name', () => {
    const result = filterBeneficiaries(SAMPLE_BENEFICIARIES, 'Dav');
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('Marco Paez');
  });

  it('should be case-insensitive', () => {
    const result = filterBeneficiaries(SAMPLE_BENEFICIARIES, 'LUPITA');
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('Lupita López');
  });

  it('should return empty array when query has 3+ chars and no match', () => {
    const result = filterBeneficiaries(SAMPLE_BENEFICIARIES, 'ZZZ');
    expect(result).toHaveLength(0);
  });

  it('should return sub-set matching contain in middle of name', () => {
    // "abio" is in "Leonardo Fabio Martínez" but not in others
    const result = filterBeneficiaries(SAMPLE_BENEFICIARIES, 'abio');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('1');
  });
});
