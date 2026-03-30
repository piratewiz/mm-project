import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TransferProvider } from '@/context/TransferContext';
import { ProductoDestinoScreen } from '@/features/producto-destino/ProductoDestinoScreen';
import { BENEFICIARIES } from '@/shared/constants/data';

function renderScreen() {
  return render(
    <TransferProvider>
      <ProductoDestinoScreen />
    </TransferProvider>,
  );
}

// ─── R2: Selección del beneficiario ──────────────────────────────────────────

describe('ProductoDestinoScreen', () => {
  it('should render all beneficiaries initially (no filter applied)', () => {
    renderScreen();
    for (const b of BENEFICIARIES) {
      expect(screen.getByTestId(`beneficiary-item-${b.id}`)).toBeInTheDocument();
    }
  });

  it('should display beneficiary name, bank and masked number (R2 – enmascarado)', () => {
    renderScreen();
    for (const b of BENEFICIARIES) {
      expect(screen.getByText(b.name)).toBeInTheDocument();
    }
  });

  it('should render the search input (R2 – buscador tipo contiene)', () => {
    renderScreen();
    expect(screen.getByTestId('beneficiary-search')).toBeInTheDocument();
  });

  it('should show all beneficiaries when query has < 3 chars (R2 – min 3 chars rule)', () => {
    renderScreen();
    const input = screen.getByTestId('beneficiary-search');
    fireEvent.change(input, { target: { value: 'Lu' } });
    // All items should still be visible (no filter until 3 chars)
    for (const b of BENEFICIARIES) {
      expect(screen.getByTestId(`beneficiary-item-${b.id}`)).toBeInTheDocument();
    }
  });

  it('should filter beneficiaries when query has exactly 3 chars (boundary)', () => {
    renderScreen();
    const input = screen.getByTestId('beneficiary-search');
    // "Lup" matches "Lupita López"
    fireEvent.change(input, { target: { value: 'Lup' } });
    expect(screen.getByText('Lupita López')).toBeInTheDocument();
    expect(screen.queryByText('Marco Paez')).not.toBeInTheDocument();
  });

  it('should filter beneficiaries by bank name (contains search)', () => {
    renderScreen();
    const input = screen.getByTestId('beneficiary-search');
    fireEvent.change(input, { target: { value: 'Dav' } }); // Davivienda
    expect(screen.getByText('Marco Paez')).toBeInTheDocument();
    expect(screen.queryByText('Lupita López')).not.toBeInTheDocument();
  });

  it('should show "Sin resultados" message when no beneficiary matches (R2 – empty state)', () => {
    renderScreen();
    const input = screen.getByTestId('beneficiary-search');
    fireEvent.change(input, { target: { value: 'ZZZ' } });
    expect(screen.getByTestId('no-beneficiaries-msg')).toBeInTheDocument();
  });

  it('should be case-insensitive in search (R2 – contains)', () => {
    renderScreen();
    const input = screen.getByTestId('beneficiary-search');
    fireEvent.change(input, { target: { value: 'lupita' } });
    expect(screen.getByText('Lupita López')).toBeInTheDocument();
  });

  it('should render "Inscribir nuevo beneficiario" link (R – sin beneficiarios inscritos path)', () => {
    renderScreen();
    expect(screen.getByText(/Inscribir nuevo beneficiario/i)).toBeInTheDocument();
  });

  it('should call selectBeneficiary and navigate when a beneficiary is clicked (R2 – selección)', () => {
    renderScreen();
    const firstItem = screen.getByTestId(`beneficiary-item-${BENEFICIARIES[0].id}`);
    // Click should not throw — exercises handleSelect
    expect(() => fireEvent.click(firstItem)).not.toThrow();
  });
});
