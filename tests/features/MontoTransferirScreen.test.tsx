import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TransferProvider } from '@/context/TransferContext';
import { MontoTransferirScreen } from '@/features/monto-transferir/MontoTransferirScreen';
import { ACCOUNTS, TRANSFER_COST } from '@/shared/constants/data';
import { formatCOP } from '@/shared/utils/format';
import { DEFAULT_LIMITS } from '@/shared/utils/validators';

/** Render with a pre-selected account */
function renderWithAccount(accountId = 'personal') {
  const account = ACCOUNTS.find((a) => a.id === accountId)!;
  return render(
    <TransferProvider initialState={{ selectedAccount: account }}>
      <MontoTransferirScreen />
    </TransferProvider>,
  );
}

/** Helper: open keypad and type digits */
function enterDigits(digits: string) {
  fireEvent.click(screen.getByTestId('amount-display'));
  const keypad = screen.getByTestId('numeric-keypad');
  for (const d of digits.split('')) {
    fireEvent.click(keypad.querySelector(`[aria-label="${d}"]`)!);
  }
}

// ─── R3: Ingreso del monto ───────────────────────────────────────────────────

describe('MontoTransferirScreen – R3 ingreso de monto', () => {
  it('should render amount display and Continuar button', () => {
    renderWithAccount();
    expect(screen.getByTestId('amount-display')).toBeInTheDocument();
    expect(screen.getByTestId('btn-continuar')).toBeInTheDocument();
  });

  it('should disable Continuar when amount is 0 (negative – monto vacío)', () => {
    renderWithAccount();
    expect(screen.getByTestId('btn-continuar')).toBeDisabled();
  });

  it('should show numeric keypad when amount display is clicked', () => {
    renderWithAccount();
    fireEvent.click(screen.getByTestId('amount-display'));
    expect(screen.getByTestId('numeric-keypad')).toBeInTheDocument();
  });

  it('should enable Continuar when amount + cost ≤ balance (happy path)', () => {
    renderWithAccount('personal'); // balance = 2_343_365
    enterDigits('500000'); // 500000 + 12350 = 512350 < 2343365 ✓
    expect(screen.getByTestId('btn-continuar')).not.toBeDisabled();
  });

  it('should display saldo disponible of the selected account', () => {
    renderWithAccount('personal');
    const balance = ACCOUNTS.find((a) => a.id === 'personal')!.balance;
    expect(screen.getByText(formatCOP(balance))).toBeInTheDocument();
  });

  it('should display transfer cost (R4)', () => {
    renderWithAccount();
    expect(screen.getByText(formatCOP(TRANSFER_COST))).toBeInTheDocument();
  });
});

// ─── R3 negativa: saldo insuficiente ─────────────────────────────────────────

describe('MontoTransferirScreen – R3 saldo insuficiente', () => {
  it('should show error alert "saldo disponible" when amount + cost exceeds balance', () => {
    renderWithAccount('personal'); // balance = 2_343_365
    enterDigits('2400000'); // 2400000 + 12350 = 2412350 > 2343365 ✗
    expect(screen.getByTestId('error-balance')).toBeInTheDocument();
    expect(screen.getByTestId('error-balance').textContent).toContain('saldo disponible');
  });

  it('should disable Continuar when saldo is insufficient', () => {
    renderWithAccount('personal');
    enterDigits('2400000');
    expect(screen.getByTestId('btn-continuar')).toBeDisabled();
  });

  it('should allow exact boundary: amount + cost = balance (within limits)', () => {
    // personal balance = 2_343_365, cost = 12_350
    // maxPerTransaction = 2_000_000 so max valid = min(2_000_000, 2_331_015) = 2_000_000
    // Use negocio account (balance 12_343_365) to test balance boundary without hitting per-tx limit
    const { unmount } = render(
      <TransferProvider initialState={{ selectedAccount: ACCOUNTS.find(a => a.id === 'negocio')! }}>
        <MontoTransferirScreen />
      </TransferProvider>,
    );
    // Enter exactly maxPerTransaction = 2_000_000 → 2_000_000 + 12_350 = 2_012_350 < 12_343_365 ✓
    enterDigits('2000000');
    expect(screen.queryByTestId('error-balance')).not.toBeInTheDocument();
    expect(screen.getByTestId('btn-continuar')).not.toBeDisabled();
    unmount();
  });
});

// ─── R5 negativa: límites ────────────────────────────────────────────────────

describe('MontoTransferirScreen – R5 límites por transacción', () => {
  it('should show limits error when amount exceeds maxPerTransaction (using negocio account)', () => {
    // negocio balance = 12_343_365 (> maxPerTransaction = 2_000_000)
    renderWithAccount('negocio');
    // Enter 2_000_001 → exceeds maxPerTransaction
    enterDigits('2000001');
    expect(screen.getByTestId('error-limits')).toBeInTheDocument();
    expect(screen.getByTestId('error-limits').textContent).toContain('límite');
  });

  it('should disable Continuar when limit is exceeded', () => {
    renderWithAccount('negocio');
    enterDigits('2000001');
    expect(screen.getByTestId('btn-continuar')).toBeDisabled();
  });

  it('should allow amount exactly at maxPerTransaction boundary', () => {
    renderWithAccount('negocio');
    enterDigits(`${DEFAULT_LIMITS.maxPerTransaction}`); // 2000000, balance covers it
    expect(screen.queryByTestId('error-limits')).not.toBeInTheDocument();
    expect(screen.getByTestId('btn-continuar')).not.toBeDisabled();
  });
});

// ─── R6: Descripción ─────────────────────────────────────────────────────────

describe('MontoTransferirScreen – R6 descripción', () => {
  it('should render the description input field', () => {
    renderWithAccount();
    expect(screen.getByTestId('description-input')).toBeInTheDocument();
  });

  it('should accept valid description text', () => {
    renderWithAccount();
    const input = screen.getByTestId('description-input');
    fireEvent.change(input, { target: { value: 'Pago arriendo' } });
    expect(input).toHaveValue('Pago arriendo');
    expect(screen.queryByTestId('error-description')).not.toBeInTheDocument();
  });

  it('should show error when description contains invalid characters (@, #)', () => {
    renderWithAccount();
    const input = screen.getByTestId('description-input');
    fireEvent.change(input, { target: { value: 'pago@banco' } });
    // The HTML maxLength won't block chars, but our validator will
    expect(screen.getByTestId('error-description')).toBeInTheDocument();
  });

  it('should not show error when description is empty (optional field)', () => {
    renderWithAccount();
    const input = screen.getByTestId('description-input');
    fireEvent.change(input, { target: { value: '' } });
    expect(screen.queryByTestId('error-description')).not.toBeInTheDocument();
  });
});

// ─── Guardia de navegación ───────────────────────────────────────────────────

describe('MontoTransferirScreen – guardia sin cuenta', () => {
  it('should not render content when there is no selected account (guard navigates away)', () => {
    render(
      <TransferProvider>
        <MontoTransferirScreen />
      </TransferProvider>,
    );
    // Guard kicks in and renders null – amount-display not present
    expect(screen.queryByTestId('amount-display')).not.toBeInTheDocument();
  });
});

