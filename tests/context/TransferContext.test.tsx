import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { type ReactNode } from 'react';
import { TransferProvider, useTransfer } from '@/context/TransferContext';
import { ACCOUNTS, BENEFICIARIES } from '@/shared/constants/data';

function wrapper({ children }: { children: ReactNode }) {
  return <TransferProvider>{children}</TransferProvider>;
}

describe('TransferContext – estado inicial', () => {
  it('should start at home screen with no selection', () => {
    const { result } = renderHook(() => useTransfer(), { wrapper });
    expect(result.current.currentScreen).toBe('home');
    expect(result.current.selectedAccount).toBeNull();
    expect(result.current.selectedBeneficiary).toBeNull();
    expect(result.current.amount).toBe(0);
    expect(result.current.description).toBe('');
  });
});

describe('TransferContext – navegación', () => {
  it('should navigate to a different screen', () => {
    const { result } = renderHook(() => useTransfer(), { wrapper });
    act(() => { result.current.navigate('transferencias'); });
    expect(result.current.currentScreen).toBe('transferencias');
  });

  it('should navigate through all valid screen ids', () => {
    const { result } = renderHook(() => useTransfer(), { wrapper });
    const screens = ['transferencias', 'producto-origen', 'producto-destino', 'monto-transferir', 'confirmar', 'procesando', 'exito', 'home'] as const;
    for (const screen of screens) {
      act(() => { result.current.navigate(screen); });
      expect(result.current.currentScreen).toBe(screen);
    }
  });
});

describe('TransferContext – selección de cuenta (R1)', () => {
  it('should store the selected account', () => {
    const { result } = renderHook(() => useTransfer(), { wrapper });
    act(() => { result.current.selectAccount(ACCOUNTS[0]); });
    expect(result.current.selectedAccount?.id).toBe('personal');
  });

  it('should replace account when selecting again', () => {
    const { result } = renderHook(() => useTransfer(), { wrapper });
    act(() => { result.current.selectAccount(ACCOUNTS[0]); });
    act(() => { result.current.selectAccount(ACCOUNTS[1]); });
    expect(result.current.selectedAccount?.id).toBe('negocio');
  });
});

describe('TransferContext – selección de beneficiario (R2)', () => {
  it('should store the selected beneficiary', () => {
    const { result } = renderHook(() => useTransfer(), { wrapper });
    act(() => { result.current.selectBeneficiary(BENEFICIARIES[0]); });
    expect(result.current.selectedBeneficiary?.name).toBe('Leonardo Fabio Martínez');
  });
});

describe('TransferContext – monto (R3)', () => {
  it('should store the transfer amount', () => {
    const { result } = renderHook(() => useTransfer(), { wrapper });
    act(() => { result.current.setAmount(500_000); });
    expect(result.current.amount).toBe(500_000);
  });

  it('should allow setting amount to 0 (reset case)', () => {
    const { result } = renderHook(() => useTransfer(), { wrapper });
    act(() => { result.current.setAmount(500_000); });
    act(() => { result.current.setAmount(0); });
    expect(result.current.amount).toBe(0);
  });
});

describe('TransferContext – descripción (R6)', () => {
  it('should store the description', () => {
    const { result } = renderHook(() => useTransfer(), { wrapper });
    act(() => { result.current.setDescription('Pago arriendo'); });
    expect(result.current.description).toBe('Pago arriendo');
  });

  it('should allow clearing the description', () => {
    const { result } = renderHook(() => useTransfer(), { wrapper });
    act(() => { result.current.setDescription('algo'); });
    act(() => { result.current.setDescription(''); });
    expect(result.current.description).toBe('');
  });
});

describe('TransferContext – completeTransfer (R9)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('should navigate to procesando immediately after completeTransfer', () => {
    const { result } = renderHook(() => useTransfer(), { wrapper });
    act(() => { result.current.completeTransfer(); });
    expect(result.current.currentScreen).toBe('procesando');
  });

  it('should set a non-empty transactionId after completeTransfer', () => {
    const { result } = renderHook(() => useTransfer(), { wrapper });
    act(() => { result.current.completeTransfer(); });
    expect(result.current.transactionId).not.toBe('');
  });

  it('should set a timestamp after completeTransfer', () => {
    const { result } = renderHook(() => useTransfer(), { wrapper });
    act(() => { result.current.completeTransfer(); });
    expect(result.current.timestamp).toBeInstanceOf(Date);
  });

  it('should navigate to exito after the processing delay', () => {
    const { result } = renderHook(() => useTransfer(), { wrapper });
    act(() => { result.current.completeTransfer(); });
    // Fast-forward all timers
    act(() => { vi.runAllTimers(); });
    expect(result.current.currentScreen).toBe('exito');
  });
});

describe('TransferContext – reset', () => {
  it('should reset state to initial after complete flow', () => {
    const { result } = renderHook(() => useTransfer(), { wrapper });
    act(() => {
      result.current.selectAccount(ACCOUNTS[0]);
      result.current.selectBeneficiary(BENEFICIARIES[0]);
      result.current.setAmount(500_000);
      result.current.setDescription('Pago arriendo');
      result.current.reset();
    });
    expect(result.current.currentScreen).toBe('home');
    expect(result.current.selectedAccount).toBeNull();
    expect(result.current.selectedBeneficiary).toBeNull();
    expect(result.current.amount).toBe(0);
    expect(result.current.description).toBe('');
  });
});

describe('TransferContext – error sin provider', () => {
  it('should throw when used outside provider', () => {
    expect(() => renderHook(() => useTransfer())).toThrow(
      'useTransfer must be used within <TransferProvider>',
    );
  });
});

