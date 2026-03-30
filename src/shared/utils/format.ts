/**
 * Formats an integer as a Colombian peso string.
 * @example formatCOP(2343365) → '$2.343.365'
 */
export function formatCOP(amount: number): string {
  return '$' + Math.floor(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

/**
 * Formats a Date to 'dd/mon/yyyy hh:mm'.
 * @example formatDate(new Date(2026,2,16,21,34)) → '16/mar/2026 21:34'
 */
export function formatDate(date: Date): string {
  const pad = (n: number): string => String(n).padStart(2, '0');
  const months = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  return `${pad(date.getDate())}/${months[date.getMonth()]}/${date.getFullYear()} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

/** Generates a random numeric transaction ID string. */
export function generateTxId(): string {
  return String(Math.floor(1_000_000 + Math.random() * 9_000_000));
}
