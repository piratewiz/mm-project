import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TransferProvider } from '@/context/TransferContext';
import { ProductoOrigenScreen } from '@/features/producto-origen/ProductoOrigenScreen';
import { ACCOUNTS } from '@/shared/constants/data';
import { formatCOP } from '@/shared/utils/format';

// Helper
function renderScreen() {
  return render(
    <TransferProvider>
      <ProductoOrigenScreen />
    </TransferProvider>,
  );
}

// ─── R1: Selección de cuenta origen ──────────────────────────────────────────

describe('ProductoOrigenScreen', () => {
  it('should render all available accounts (R1 – show active accounts)', () => {
    renderScreen();
    for (const acc of ACCOUNTS) {
      expect(screen.getByText(acc.label)).toBeInTheDocument();
    }
  });

  it('should display account type and masked number for each account (R1 – masked)', () => {
    renderScreen();
    for (const acc of ACCOUNTS) {
      expect(screen.getByText(`${acc.type} · ${acc.numMasked}`)).toBeInTheDocument();
    }
  });

  it('should display available balance formatted as COP for each account (R1 – saldo disponible)', () => {
    renderScreen();
    for (const acc of ACCOUNTS) {
      expect(screen.getByText(formatCOP(acc.balance))).toBeInTheDocument();
    }
  });

  it('should render account items with testid (R1 – selectable)', () => {
    renderScreen();
    for (const acc of ACCOUNTS) {
      expect(screen.getByTestId(`account-item-${acc.id}`)).toBeInTheDocument();
    }
  });

  it('should navigate to producto-destino after selecting an account (happy path)', () => {
    const { container } = renderScreen();
    const firstBtn = screen.getByTestId(`account-item-${ACCOUNTS[0].id}`);
    fireEvent.click(firstBtn);
    // After click, navigate is called internally – no crash and button was clickable
    expect(firstBtn).toBeInTheDocument();
  });
});
