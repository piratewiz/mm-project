import {
  createContext,
  useContext,
  useReducer,
  useCallback,
  type ReactNode,
} from 'react';
import type { ScreenId, Account, Beneficiary } from '@/shared/types';

interface AppState {
  currentScreen: ScreenId;
  selectedAccount: Account | null;
  selectedBeneficiary: Beneficiary | null;
  amount: number;
  description: string;
  transactionId: string;
  timestamp: Date | null;
}

type Action =
  | { type: 'NAVIGATE'; screen: ScreenId }
  | { type: 'SELECT_ACCOUNT'; account: Account }
  | { type: 'SELECT_BENEFICIARY'; beneficiary: Beneficiary }
  | { type: 'SET_AMOUNT'; amount: number }
  | { type: 'SET_DESCRIPTION'; description: string }
  | { type: 'COMPLETE'; transactionId: string; timestamp: Date }
  | { type: 'RESET' };

const initialState: AppState = {
  currentScreen: 'home',
  selectedAccount: null,
  selectedBeneficiary: null,
  amount: 0,
  description: '',
  transactionId: '',
  timestamp: null,
};

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'NAVIGATE':
      return { ...state, currentScreen: action.screen };
    case 'SELECT_ACCOUNT':
      return { ...state, selectedAccount: action.account };
    case 'SELECT_BENEFICIARY':
      return { ...state, selectedBeneficiary: action.beneficiary };
    case 'SET_AMOUNT':
      return { ...state, amount: action.amount };
    case 'SET_DESCRIPTION':
      return { ...state, description: action.description };
    case 'COMPLETE':
      return { ...state, transactionId: action.transactionId, timestamp: action.timestamp };
    case 'RESET':
      return { ...initialState };
  }
}

interface TransferContextValue extends AppState {
  navigate: (screen: ScreenId) => void;
  selectAccount: (account: Account) => void;
  selectBeneficiary: (beneficiary: Beneficiary) => void;
  setAmount: (amount: number) => void;
  setDescription: (description: string) => void;
  completeTransfer: () => void;
  reset: () => void;
}

const TransferContext = createContext<TransferContextValue | null>(null);

export function TransferProvider({
  children,
  initialState: init,
}: {
  children: ReactNode;
  initialState?: Partial<AppState>;
}) {
  const [state, dispatch] = useReducer(reducer, init ? { ...initialState, ...init } : initialState);

  const navigate = useCallback((screen: ScreenId) => {
    dispatch({ type: 'NAVIGATE', screen });
  }, []);

  const selectAccount = useCallback((account: Account) => {
    dispatch({ type: 'SELECT_ACCOUNT', account });
  }, []);

  const selectBeneficiary = useCallback((beneficiary: Beneficiary) => {
    dispatch({ type: 'SELECT_BENEFICIARY', beneficiary });
  }, []);

  const setAmount = useCallback((amount: number) => {
    dispatch({ type: 'SET_AMOUNT', amount });
  }, []);

  const setDescription = useCallback((description: string) => {
    dispatch({ type: 'SET_DESCRIPTION', description });
  }, []);

  const completeTransfer = useCallback(() => {
    const txId = String(Math.floor(1_000_000 + Math.random() * 9_000_000));
    const now = new Date();
    dispatch({ type: 'NAVIGATE', screen: 'procesando' });
    dispatch({ type: 'COMPLETE', transactionId: txId, timestamp: now });
    const delay = 1200 + Math.random() * 800;
    setTimeout(() => {
      dispatch({ type: 'NAVIGATE', screen: 'exito' });
    }, delay);
  }, []);

  const reset = useCallback(() => {
    dispatch({ type: 'RESET' });
  }, []);

  const value: TransferContextValue = {
    ...state,
    navigate,
    selectAccount,
    selectBeneficiary,
    setAmount,
    setDescription,
    completeTransfer,
    reset,
  };

  return (
    <TransferContext.Provider value={value}>
      {children}
    </TransferContext.Provider>
  );
}

export function useTransfer(): TransferContextValue {
  const ctx = useContext(TransferContext);
  if (!ctx) throw new Error('useTransfer must be used within <TransferProvider>');
  return ctx;
}
