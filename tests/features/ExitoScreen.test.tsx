import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TransferProvider } from '@/context/TransferContext';
import { ExitoScreen } from '@/features/exito/ExitoScreen';
import { ACCOUNTS, BENEFICIARIES, TRANSFER_COST } from '@/shared/constants/data';
import { formatCOP, formatDate } from '@/shared/utils/format';

const TX_DATE = new Date(2026, 2, 27, 10, 30); // 27/mar/2026 10:30

const successState = {
  selectedAccount: ACCOUNTS[0],
  selectedBeneficiary: BENEFICIARIES[0],
  amount: 500_000,
  transactionId: '1234567',
  timestamp: TX_DATE,
  currentScreen: 'exito' as const,
};

function renderExito(overrides = {}) {
  return render(
    <TransferProvider initialState={{ ...successState, ...overrides }}>
      <ExitoScreen />
    </TransferProvider>,
  );
}

// ─── R9: Pantalla de éxito ───────────────────────────────────────────────────

describe('ExitoScreen – R9 resultado exitoso', () => {
  it('should display the transferred amount (R9 – monto)', () => {
    renderExito();
    expect(screen.getByTestId('exito-amount').textContent).toBe(formatCOP(500_000));
  });

  it('should display total debitado (amount + cost)', () => {
    renderExito();
    const total = 500_000 + TRANSFER_COST;
    expect(screen.getByText(`Total debitado: ${formatCOP(total)}`)).toBeInTheDocument();
  });

  it('should display the transaction ID (R9 – número de comprobante)', () => {
    renderExito();
    expect(screen.getByTestId('exito-txid').textContent).toBe('1234567');
  });

  it('should display the formatted date and time (R9 – fecha y hora)', () => {
    renderExito();
    expect(screen.getByTestId('exito-date').textContent).toBe(formatDate(TX_DATE));
  });

  it('should display the beneficiary name (R9 – beneficiario nombre)', () => {
    renderExito();
    expect(screen.getByTestId('exito-bene').textContent).toBe(BENEFICIARIES[0].name);
  });

  it('should display the beneficiary bank (R9 – banco destino)', () => {
    renderExito();
    expect(screen.getByText(BENEFICIARIES[0].bank)).toBeInTheDocument();
  });

  it('should display the beneficiary masked account (R9 – cuenta enmascarada)', () => {
    renderExito();
    expect(screen.getByText(BENEFICIARIES[0].numMasked)).toBeInTheDocument();
  });

  it('should display the source masked account (R9 – cuenta origen)', () => {
    renderExito();
    expect(screen.getByText(ACCOUNTS[0].numMasked)).toBeInTheDocument();
  });
});

// ─── R10: Comprobante ────────────────────────────────────────────────────────

describe('ExitoScreen – R10 comprobante', () => {
  it('should render Download and Share buttons (R10 – descargar y compartir)', () => {
    renderExito();
    expect(screen.getByText('Descargar')).toBeInTheDocument();
    expect(screen.getByText('Compartir')).toBeInTheDocument();
  });
});

// ─── Acciones post-éxito ─────────────────────────────────────────────────────

describe('ExitoScreen – acciones', () => {
  it('should render "Hacer otra transferencia" button', () => {
    renderExito();
    expect(screen.getByTestId('btn-otra-transferencia')).toBeInTheDocument();
  });

  it('should render "Finalizar" button', () => {
    renderExito();
    expect(screen.getByTestId('btn-finalizar')).toBeInTheDocument();
  });

  it('should not throw when "Hacer otra transferencia" is clicked (resets + navigates)', () => {
    renderExito();
    expect(() => fireEvent.click(screen.getByTestId('btn-otra-transferencia'))).not.toThrow();
  });

  it('should not throw when "Finalizar" is clicked (resets + navigates to home)', () => {
    renderExito();
    expect(() => fireEvent.click(screen.getByTestId('btn-finalizar'))).not.toThrow();
  });
});

// ─── Guardia sin estado ──────────────────────────────────────────────────────

describe('ExitoScreen – guardia de estado', () => {
  it('should not render exito-screen when account is missing (negative – guard)', () => {
    render(
      <TransferProvider initialState={{ selectedBeneficiary: BENEFICIARIES[0], currentScreen: 'exito' }}>
        <ExitoScreen />
      </TransferProvider>,
    );
    expect(screen.queryByTestId('exito-screen')).not.toBeInTheDocument();
  });

  it('should not render exito-screen when beneficiary is missing (negative – guard)', () => {
    render(
      <TransferProvider initialState={{ selectedAccount: ACCOUNTS[0], currentScreen: 'exito' }}>
        <ExitoScreen />
      </TransferProvider>,
    );
    expect(screen.queryByTestId('exito-screen')).not.toBeInTheDocument();
  });
});
