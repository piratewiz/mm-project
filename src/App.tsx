import { useTransfer } from '@/context/TransferContext';
import { MainHeader } from '@/shared/components/MainHeader';
import { SubflowHeader } from '@/shared/components/SubflowHeader';
import { StepBar } from '@/shared/components/StepBar';
import { BottomNav } from '@/shared/components/BottomNav';
import { DashboardScreen } from '@/features/dashboard/DashboardScreen';
import { TransferenciasScreen } from '@/features/transferencias/TransferenciasScreen';
import { ProductoOrigenScreen } from '@/features/producto-origen/ProductoOrigenScreen';
import { ProductoDestinoScreen } from '@/features/producto-destino/ProductoDestinoScreen';
import { ConfirmarScreen } from '@/features/confirmar/ConfirmarScreen';
import { ProcesandoScreen } from '@/features/procesando/ProcesandoScreen';
import { ExitoScreen } from '@/features/exito/ExitoScreen';
import type { ScreenId } from '@/shared/types';
import { MontoTransferirScreen } from './features/monto-transferir/MontoTransferirScreen';

type StepConfig = { label: string; progress: number; back: ScreenId };

const STEP_CONFIG: Partial<Record<ScreenId, StepConfig>> = {
  'producto-origen':  { label: 'Paso 1 de 4', progress: 25,  back: 'transferencias' },
  'producto-destino': { label: 'Paso 2 de 4', progress: 50,  back: 'producto-origen' },
  'monto-transferir': { label: 'Paso 3 de 4', progress: 75,  back: 'producto-destino' },
  'confirmar':        { label: 'Paso 4 de 4', progress: 100, back: 'monto-transferir' },
};

const SUBFLOW_SCREENS: ScreenId[] = ['producto-origen', 'producto-destino', 'monto-transferir', 'confirmar'];
const NO_CHROME_SCREENS: ScreenId[] = ['procesando', 'exito'];
const BOTTOM_NAV_SCREENS: ScreenId[] = ['transferencias'];

function CurrentScreen({ screen }: { screen: ScreenId }) {
  switch (screen) {
    case 'home':             return <DashboardScreen />;
    case 'transferencias':   return <TransferenciasScreen />;
    case 'producto-origen':  return <ProductoOrigenScreen />;
    case 'producto-destino': return <ProductoDestinoScreen />;
    case 'monto-transferir': return <MontoTransferirScreen />;
    case 'confirmar':        return <ConfirmarScreen />;
    case 'procesando':       return <ProcesandoScreen />;
    case 'exito':            return <ExitoScreen />;
  }
}

export function App() {
  const { currentScreen, navigate } = useTransfer();
  const isSubflow  = SUBFLOW_SCREENS.includes(currentScreen);
  const isNoChrome = NO_CHROME_SCREENS.includes(currentScreen);
  const showBottomNav = BOTTOM_NAV_SCREENS.includes(currentScreen);
  const stepCfg = STEP_CONFIG[currentScreen];

  return (
    <div className="flex justify-center min-h-screen" style={{ background: '#E8ECF4' }}>
      <div className="w-full max-w-[390px] min-h-screen flex flex-col" style={{ background: '#EEF0F7' }}>
        {!isNoChrome && !isSubflow && <MainHeader />}
        {isSubflow && (
          <SubflowHeader
            onBack={() => stepCfg && navigate(stepCfg.back)}
            onClose={() => navigate('home')}
          />
        )}

        {/* Screen content — key forces remount on navigation, resetting local state */}
        <div key={currentScreen} className="flex-1 flex flex-col overflow-y-auto scroll-hide">
          <CurrentScreen screen={currentScreen} />
        </div>

        {stepCfg && !isNoChrome && (
          <StepBar label={stepCfg.label} progress={stepCfg.progress} />
        )}
        {showBottomNav && <BottomNav />}
      </div>
    </div>
  );
}
