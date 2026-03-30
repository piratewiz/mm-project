import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ProcesandoScreen } from '@/features/procesando/ProcesandoScreen';

// ─── R9: Pantalla procesando ──────────────────────────────────────────────────

describe('ProcesandoScreen', () => {
  it('should render the procesando screen container', () => {
    render(<ProcesandoScreen />);
    expect(screen.getByTestId('procesando-screen')).toBeInTheDocument();
  });

  it('should render the loading spinner with accessible label (R9 – procesando)', () => {
    render(<ProcesandoScreen />);
    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(screen.getByLabelText('Procesando transferencia')).toBeInTheDocument();
  });

  it('should display "Procesando" text', () => {
    render(<ProcesandoScreen />);
    expect(screen.getByText('Procesando')).toBeInTheDocument();
  });

  it('should display "Por favor espera…" message', () => {
    render(<ProcesandoScreen />);
    expect(screen.getByText(/Por favor espera/i)).toBeInTheDocument();
  });
});
