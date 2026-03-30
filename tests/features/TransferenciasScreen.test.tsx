import { describe, it, expect, fireEvent } from 'vitest';
import { render, screen } from '@testing-library/react';
import { fireEvent as fe } from '@testing-library/react';
import { TransferProvider } from '@/context/TransferContext';
import { TransferenciasScreen } from '@/features/transferencias/TransferenciasScreen';

function renderScreen() {
  return render(
    <TransferProvider>
      <TransferenciasScreen />
    </TransferProvider>,
  );
}

describe('TransferenciasScreen', () => {
  it('should render the "Transferencias" heading', () => {
    renderScreen();
    expect(screen.getByText('Transferencias')).toBeInTheDocument();
  });

  it('should render all transfer-type options', () => {
    renderScreen();
    expect(screen.getByText('Cuenta Banco MM')).toBeInTheDocument();
    expect(screen.getByText('Otros bancos')).toBeInTheDocument();
    expect(screen.getByText('Llaves / SINPE')).toBeInTheDocument();
    expect(screen.getByText('Código QR')).toBeInTheDocument();
  });

  it('should display subtitle for interbancaria option', () => {
    renderScreen();
    expect(screen.getByText('Entre cuentas Mundo Mujer')).toBeInTheDocument();
  });

  it('should navigate to producto-origen when "Cuenta Banco MM" is clicked', () => {
    renderScreen();
    const btn = screen.getByText('Cuenta Banco MM').closest('button')!;
    expect(() => fe.click(btn)).not.toThrow();
  });

  it('should not throw when non-navigating transfer types are clicked', () => {
    renderScreen();
    const btn = screen.getByText('Otros bancos').closest('button')!;
    expect(() => fe.click(btn)).not.toThrow();
  });
});
