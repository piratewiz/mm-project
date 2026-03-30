/**
 * Business-rule validators for the transfer flow.
 * All thresholds are configurable for testing.
 */

export const DEFAULT_LIMITS = {
  maxPerTransaction: 2_000_000,
  dailyLimit: 5_000_000,
  monthlyLimit: 20_000_000,
} as const;

export type TransferLimits = {
  maxPerTransaction: number;
  dailyLimit: number;
  monthlyLimit: number;
};

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

/** R3 – balance must cover amount + cost */
export function validateBalance(
  amount: number,
  cost: number,
  balance: number,
): ValidationResult {
  if (amount <= 0) return { valid: false, error: 'El monto debe ser mayor a cero.' };
  if (amount + cost > balance) {
    return { valid: false, error: 'Tu saldo disponible no es suficiente.' };
  }
  return { valid: true };
}

/** R5 – amount must not exceed per-transaction / daily / monthly limits */
export function validateLimits(
  amount: number,
  limits: TransferLimits = DEFAULT_LIMITS,
): ValidationResult {
  if (amount > limits.maxPerTransaction) {
    return {
      valid: false,
      error: `Superaste tu límite por transacción. Puedes intentarlo con un monto menor o revisar tus topes vigentes.`,
    };
  }
  if (amount > limits.dailyLimit) {
    return {
      valid: false,
      error: `Superaste tu límite diario. Puedes intentarlo con un monto menor o revisar tus topes vigentes.`,
    };
  }
  if (amount > limits.monthlyLimit) {
    return {
      valid: false,
      error: `Superaste tu límite mensual. Puedes intentarlo con un monto menor o revisar tus topes vigentes.`,
    };
  }
  return { valid: true };
}

/** R6 – description: optional, 0-60 chars, alphanumeric + allowed specials */
const DESCRIPTION_ALLOWED = /^[a-zA-Z0-9 áéíóúÁÉÍÓÚüÜñÑ.,\- ]{0,60}$/;

export function validateDescription(description: string): ValidationResult {
  if (description.length > 60) {
    return { valid: false, error: 'La descripción no puede superar 60 caracteres.' };
  }
  if (!DESCRIPTION_ALLOWED.test(description)) {
    return {
      valid: false,
      error: 'La descripción solo puede contener letras, números, puntos, comas, guiones y espacios.',
    };
  }
  return { valid: true };
}

/** R2 – beneficiary search requires at least 3 characters */
export function isSearchQueryValid(query: string): boolean {
  return query.trim().length >= 3;
}

/** R2 – "contains" search among beneficiary name or bank */
export function filterBeneficiaries<T extends { name: string; bank: string }>(
  list: readonly T[],
  query: string,
): T[] {
  if (!isSearchQueryValid(query)) return [...list];
  const q = query.toLowerCase();
  return list.filter(
    (b) => b.name.toLowerCase().includes(q) || b.bank.toLowerCase().includes(q),
  );
}
