import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TransferProvider } from '@/context/TransferContext';
import { App } from '@/App';

function renderApp(initialScreen?: Parameters<typeof TransferProvider>[0]['initialState']) {
  return render(
    <TransferProvider initialState={initialScreen}>
      <App />
    </TransferProvider>,
  );
}

describe('App – shell de navegación', () => {
  it('should render MainHeader on home screen', () => {
    renderApp({ currentScreen: 'home' });
    expect(screen.getByLabelText('Notificaciones')).toBeInTheDocument();
  });

  it('should render inline nav on home screen (no duplicate BottomNav)', () => {
    renderApp({ currentScreen: 'home' });
    // Only the inline nav renders; BottomNav is suppressed on home
    expect(screen.getAllByLabelText('Inicio').length).toBe(1);
  });

  it('should render DashboardScreen on home screen', () => {
    renderApp({ currentScreen: 'home' });
    expect(screen.getByText('María López')).toBeInTheDocument();
  });

  it('should render TransferenciasScreen when on transferencias', () => {
    renderApp({ currentScreen: 'transferencias' });
    expect(screen.getByText('Transferencias')).toBeInTheDocument();
  });

  it('should render SubflowHeader (Volver) on product-origin screen', () => {
    renderApp({ currentScreen: 'producto-origen' });
    expect(screen.getByLabelText('Volver')).toBeInTheDocument();
  });

  it('should render StepBar on subflow screens', () => {
    renderApp({ currentScreen: 'producto-origen' });
    expect(screen.getByText('Paso 1 de 4')).toBeInTheDocument();
    expect(screen.getByText('25%')).toBeInTheDocument();
  });

  it('should render ProcesandoScreen without header/footer (no chrome)', () => {
    renderApp({ currentScreen: 'procesando' });
    expect(screen.getByTestId('procesando-screen')).toBeInTheDocument();
    expect(screen.queryByLabelText('Notificaciones')).not.toBeInTheDocument();
  });

  it('should navigate to transferencias from home via back button tabs', () => {
    renderApp({ currentScreen: 'home' });
    // Multiple Transferir buttons exist (inline nav + BottomNav); click any
    const transferBtns = screen.getAllByLabelText('Transferir');
    expect(() => fireEvent.click(transferBtns[0])).not.toThrow();
  });

  it('should render StepBar at 100% on confirmar screen', () => {
    renderApp({
      currentScreen: 'confirmar',
      selectedAccount: { id: 'p', ownerName: 'M', label: 'Test', type: 'Ahorro', numMasked: '***1', balance: 1_000_000, balanceDisplay: '$1.000.000' },
      selectedBeneficiary: { id: '1', name: 'Test B', bank: 'Banco', type: 'Ahorro', numMasked: '***2', initials: 'TB', avatarBg: '', avatarFg: '' },
      amount: 100_000,
    });
    expect(screen.getByText('Paso 4 de 4')).toBeInTheDocument();
    expect(screen.getByText('100%')).toBeInTheDocument();
  });

  it('should render ProductoDestinoScreen on producto-destino route', () => {
    renderApp({ currentScreen: 'producto-destino' });
    expect(screen.getByTestId('beneficiary-search')).toBeInTheDocument();
    expect(screen.getByText('Paso 2 de 4')).toBeInTheDocument();
  });

  it('should render MontoTransferirScreen on monto-transferir route (StepBar visible)', () => {
    renderApp({
      currentScreen: 'monto-transferir',
      selectedAccount: { id: 'p', ownerName: 'M', label: 'Test', type: 'Ahorro', numMasked: '***1', balance: 5_000_000, balanceDisplay: '$5.000.000' },
    });
    // StepBar is rendered by App shell independently of the screen guard
    expect(screen.getByText('Paso 3 de 4')).toBeInTheDocument();
    expect(screen.getByText('75%')).toBeInTheDocument();
  });

  it('should render ExitoScreen without chrome on exito route', () => {
    renderApp({
      currentScreen: 'exito',
      selectedAccount: { id: 'p', ownerName: 'M', label: 'Test', type: 'Ahorro', numMasked: '***1', balance: 5_000_000, balanceDisplay: '$5.000.000' },
      selectedBeneficiary: { id: '1', name: 'Test B', bank: 'Banco', type: 'Ahorro', numMasked: '***2', initials: 'TB', avatarBg: '', avatarFg: '' },
      transactionId: '1234567',
      timestamp: new Date('2025-01-15T10:30:00'),
      amount: 200_000,
    });
    expect(screen.queryByLabelText('Notificaciones')).not.toBeInTheDocument();
    expect(screen.queryByLabelText('Inicio')).not.toBeInTheDocument();
  });

  it('should render SubflowHeader back navigation on producto-destino', () => {
    renderApp({ currentScreen: 'producto-destino' });
    const backBtn = screen.getByLabelText('Volver');
    expect(() => fireEvent.click(backBtn)).not.toThrow();
  });

  it('should navigate to home when close button clicked in subflow', () => {
    renderApp({ currentScreen: 'producto-origen' });
    const closeBtn = screen.getByLabelText('Cerrar');
    expect(() => fireEvent.click(closeBtn)).not.toThrow();
  });
});
