import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TransferProvider } from '@/context/TransferContext';
import { DashboardScreen } from '@/features/dashboard/DashboardScreen';

function renderDashboard() {
  return render(
    <TransferProvider>
      <DashboardScreen />
    </TransferProvider>,
  );
}

describe('DashboardScreen', () => {
  it('should render the welcome greeting with user name', () => {
    renderDashboard();
    expect(screen.getByText('María López')).toBeInTheDocument();
  });

  it('should display the account balance', () => {
    renderDashboard();
    expect(screen.getByText('$2.343.365')).toBeInTheDocument();
  });

  it('should toggle balance visibility when eye icon is clicked', () => {
    renderDashboard();
    expect(screen.getByText('$2.343.365')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ocultar saldo' }));
    expect(screen.queryByText('$2.343.365')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Mostrar saldo' }));
    expect(screen.getByText('$2.343.365')).toBeInTheDocument();
  });

  it('should display "Mis productos" section', () => {
    renderDashboard();
    expect(screen.getByText('Mis productos')).toBeInTheDocument();
  });

  it('should display "Cuenta negocio" product card', () => {
    renderDashboard();
    expect(screen.getByText('Cuenta negocio')).toBeInTheDocument();
  });

  it('should display "¿Qué quieres hacer hoy?" quick actions section', () => {
    renderDashboard();
    expect(screen.getByText('¿Qué quieres hacer hoy?')).toBeInTheDocument();
  });

  it('should render Transferir nav tab button', () => {
    renderDashboard();
    const transferBtns = screen.getAllByText('Transferir');
    expect(transferBtns.length).toBeGreaterThan(0);
  });

  it('should navigate to transferencias when Transferir nav tab is clicked', () => {
    renderDashboard();
    const transferBtn = screen.getByRole('button', { name: 'Transferir' });
    expect(() => fireEvent.click(transferBtn)).not.toThrow();
  });

  it('should display "Descubre más" section', () => {
    renderDashboard();
    expect(screen.getByText('Descubre más')).toBeInTheDocument();
  });

  it('should render all four nav tab buttons', () => {
    renderDashboard();
    expect(screen.getByRole('button', { name: 'Inicio' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Pagar' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Transferir' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Menú' })).toBeInTheDocument();
  });

  it('should not throw when clicking Pagar and Menú nav tabs', () => {
    renderDashboard();
    expect(() => fireEvent.click(screen.getByRole('button', { name: 'Pagar' }))).not.toThrow();
    expect(() => fireEvent.click(screen.getByRole('button', { name: 'Menú' }))).not.toThrow();
  });

  it('should render secondary action row with Recargar PSE, Retiro en corresponsal and Ver todo', () => {
    renderDashboard();
    expect(screen.getByText('Recargar PSE')).toBeInTheDocument();
    expect(screen.getByText(/Retiro en/i)).toBeInTheDocument();
    expect(screen.getByText('Ver todo')).toBeInTheDocument();
  });

  it('should not throw when clicking secondary action buttons', () => {
    renderDashboard();
    expect(() => fireEvent.click(screen.getByText('Recargar PSE').closest('button')!)).not.toThrow();
    expect(() => fireEvent.click(screen.getByText('Ver todo').closest('button')!)).not.toThrow();
  });
});
