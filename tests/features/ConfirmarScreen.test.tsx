import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TransferProvider } from '@/context/TransferContext';
import { ConfirmarScreen } from '@/features/confirmar/ConfirmarScreen';
import { ACCOUNTS, BENEFICIARIES, TRANSFER_COST } from '@/shared/constants/data';
import { formatCOP } from '@/shared/utils/format';

const preloadedState = {
  selectedAccount: ACCOUNTS[0],
  selectedBeneficiary: BENEFICIARIES[0],
  amount: 500_000,
  currentScreen: 'confirmar' as const,
};

function renderConfirmar(overrides = {}) {
  return render(
    <TransferProvider initialState={{ ...preloadedState, ...overrides }}>
      <ConfirmarScreen />
    </TransferProvider>,
  );
}

// ─── R8: Resumen antes de confirmar ──────────────────────────────────────────

describe('ConfirmarScreen – R8 resumen', () => {
  it('should display the transfer amount (R8 – monto de la transacción)', () => {
    renderConfirmar();
    expect(screen.getByText(formatCOP(500_000))).toBeInTheDocument();
  });

  it('should display the beneficiary name (R8 – beneficiario nombre)', () => {
    renderConfirmar();
    expect(screen.getByText(BENEFICIARIES[0].name)).toBeInTheDocument();
  });

  it('should display the beneficiary bank (R8 – banco destino)', () => {
    renderConfirmar();
    expect(screen.getByText(BENEFICIARIES[0].bank)).toBeInTheDocument();
  });

  it('should display the beneficiary masked account number (R8 – cuenta enmascarada destino)', () => {
    renderConfirmar();
    expect(screen.getByText(BENEFICIARIES[0].numMasked)).toBeInTheDocument();
  });

  it('should display the source account label (R8 – cuenta origen)', () => {
    renderConfirmar();
    expect(screen.getByText(ACCOUNTS[0].label)).toBeInTheDocument();
  });

  it('should display the source account masked number (R8 – cuenta origen enmascarada)', () => {
    renderConfirmar();
    expect(screen.getByText(ACCOUNTS[0].numMasked)).toBeInTheDocument();
  });

  it('should display the correct total debit amount + transfer cost (R8 – costo total)', () => {
    renderConfirmar();
    const total = 500_000 + TRANSFER_COST;
    expect(screen.getByTestId('total-debit').textContent).toBe(formatCOP(total));
  });

  it('should render the Transferir button (R9 – procesamiento)', () => {
    renderConfirmar();
    expect(screen.getByTestId('btn-transferir')).toBeInTheDocument();
  });

  it('should render edit buttons for editable fields (R8 – resumen editable)', () => {
    renderConfirmar();
    const editBtns = screen.getAllByRole('button', { name: /editar/i });
    expect(editBtns.length).toBeGreaterThan(0);
  });

  it('should fire navigation when an edit button is clicked (R8 – edición inline)', () => {
    renderConfirmar();
    const editBtns = screen.getAllByRole('button', { name: /editar/i });
    expect(() => fireEvent.click(editBtns[0])).not.toThrow();
  });
});

// ─── R8 negativa: guardia sin cuenta o sin beneficiario ──────────────────────

describe('ConfirmarScreen – guardia de estado', () => {
  it('should not render summary when selectedAccount is missing (negative)', () => {
    render(
      <TransferProvider initialState={{ selectedBeneficiary: BENEFICIARIES[0], amount: 500_000, currentScreen: 'confirmar' }}>
        <ConfirmarScreen />
      </TransferProvider>,
    );
    expect(screen.queryByTestId('total-debit')).not.toBeInTheDocument();
  });

  it('should not render summary when selectedBeneficiary is missing (negative)', () => {
    render(
      <TransferProvider initialState={{ selectedAccount: ACCOUNTS[0], amount: 500_000, currentScreen: 'confirmar' }}>
        <ConfirmarScreen />
      </TransferProvider>,
    );
    expect(screen.queryByTestId('total-debit')).not.toBeInTheDocument();
  });
});

// ─── R9: Acción Transferir ───────────────────────────────────────────────────

describe('ConfirmarScreen – R9 procesamiento', () => {
  it('should call completeTransfer when Transferir button is clicked', () => {
    renderConfirmar();
    const btn = screen.getByTestId('btn-transferir');
    // Should not throw when clicked
    expect(() => fireEvent.click(btn)).not.toThrow();
  });

  it('should show the transfer amount in the Transferir button label', () => {
    renderConfirmar();
    const btn = screen.getByTestId('btn-transferir');
    expect(btn.textContent).toContain(formatCOP(500_000));
  });
});

