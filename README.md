# Mundo Mujer React 19 + Vite

Aplicación móvil (maqueta responsiva) para el flujo de transferencias del banco Mundo Mujer. El objetivo es llevar el prototipo HTML original a una SPA en React 19 con TypeScript, manteniendo la experiencia visual del mockup, validaciones de negocio (monto y saldo), navegación completa entre pantallas y una base de pruebas automatizadas que asegure la regresión mínima.

Documentación del proceso completo: configuración, maquetación, migración a React 19, estado global, componentes, pruebas y agentes usados.

## 1. Contexto y objetivos
- Requerimiento: migrar el prototipo HTML del flujo de transferencias a una app React 19 con TypeScript, arquitectura feature-based y pruebas.
- Insumo visual: prototipo original guardado en [docs/mockup.html](docs/mockup.html) (copia del `index.html` inicial de 1300 líneas).
- Alcance funcional: flujo completo "home → transferencias → producto-origen → producto-destino → monto-transferir → confirmar → procesando → exito" con validaciones y navegación de ida y vuelta.
- Agentes usados: [Frontend_Senior_React19.md](.github/agentes/Frontend_Senior_React19.md), [QA_Tester.md](.github/agentes/QA_Tester.md) y guía base [AGENTS.md](AGENTS.md).

## 2. Stack y dependencias
- Runtime: Node 22+ (proyecto probado en Windows).
- Build: Vite 8 + @vitejs/plugin-react.
- Lenguaje: TypeScript 5.9 (estricto, JSX react-jsx, alias `@/*`).
- UI: React 19, estilos vía Tailwind CDN (sin paquete npm) y CSS global en [src/index.css](src/index.css).
- Estado: Context + useReducer en [src/context/TransferContext.tsx](src/context/TransferContext.tsx).
- Testing: Vitest + @testing-library/react + @testing-library/jest-dom (setup en [tests/setup.ts](tests/setup.ts)).
- Datos fijos: cuentas, beneficiarios y costo en [src/shared/constants/data.ts](src/shared/constants/data.ts).
- Utilidades: formato COP y fecha en [src/shared/utils/format.ts](src/shared/utils/format.ts).

## 3. Estructura
```
src/
  main.tsx              # Entry React (createRoot)
  App.tsx               # Shell de navegación y layout
  index.css             # Estilos globales y helpers (keypad, spinner, etc.)
  context/TransferContext.tsx  # Estado global y acciones
  shared/
    components/         # Logo, MainHeader, SubflowHeader, StepBar, BottomNav
    constants/data.ts   # ACCOUNTS, BENEFICIARIES, TRANSFER_COST
    types/index.ts      # ScreenId, Account, Beneficiary
    utils/format.ts     # formatCOP, formatDate, generateTxId
  features/
    dashboard/
    transferencias/
    producto-origen/
    producto-destino/
    monto-transferir/ (NumericKeypad)
    confirmar/
    procesando/
    exito/
```

## 4. Instalación y ejecución
1) Instalar dependencias
```bash
npm install
```
2) Desarrollo
```bash
npm run dev
```
3) Type check
```bash
npx tsc --noEmit
```
4) Tests
```bash
npm run test:run
```
5) Build producción
```bash
npm run build
```
Salidas actuales:
- TypeScript: sin errores.
- Tests: 25/25 pasan (4 suites).
- Build: exitoso, bundle principal ~223 KB gzip.

## 5. Flujo funcional implementado
- **Home** ([src/features/dashboard/DashboardScreen.tsx](src/features/dashboard/DashboardScreen.tsx)): saldo, accesos rápidos, productos, descubre.
- **Transferencias** ([src/features/transferencias/TransferenciasScreen.tsx](src/features/transferencias/TransferenciasScreen.tsx)): tipos de transferencia; el flujo activo navega a producto-origen.
- **Producto origen** ([src/features/producto-origen/ProductoOrigenScreen.tsx](src/features/producto-origen/ProductoOrigenScreen.tsx)): selección de cuenta; guarda `selectedAccount` y avanza a destino.
- **Producto destino** ([src/features/producto-destino/ProductoDestinoScreen.tsx](src/features/producto-destino/ProductoDestinoScreen.tsx)): búsqueda y selección de beneficiario; guarda `selectedBeneficiary` y avanza a monto.
- **Monto transferir** ([src/features/monto-transferir/MontoTransferirScreen.tsx](src/features/monto-transferir/MontoTransferirScreen.tsx)): keypad numérico, validación `amount > 0 && amount + TRANSFER_COST <= balance`; guarda `amount` y avanza a confirmar. Incluye guardia para redirigir si falta cuenta.
- **Confirmar** ([src/features/confirmar/ConfirmarScreen.tsx](src/features/confirmar/ConfirmarScreen.tsx)): resumen editable, costo aplicado, botón Transferir ejecuta `completeTransfer()`.
- **Procesando** ([src/features/procesando/ProcesandoScreen.tsx](src/features/procesando/ProcesandoScreen.tsx)): spinner con fondo oscuro.
- **Éxito** ([src/features/exito/ExitoScreen.tsx](src/features/exito/ExitoScreen.tsx)): muestra monto, total debitado, txId y timestamp; acciones "Otra transferencia" (reset + transferencias) y "Finalizar" (reset + home). Incluye dos acciones adicionales:
  - **Descargar**: genera un archivo `comprobante-{txId}.txt` con todos los datos de la transacción y lo descarga automáticamente vía `Blob` + URL objeto.
  - **Compartir**: usa la [Web Share API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Share_API) (`navigator.share`) cuando el navegador la soporta (típicamente en móvil); si no está disponible, copia el comprobante al portapapeles como fallback.

## 6. Estado y navegación
- Estado global en `TransferContext` con acciones: NAVIGATE, SELECT_ACCOUNT, SELECT_BENEFICIARY, SET_AMOUNT, COMPLETE, RESET.
- `completeTransfer()` → NAVIGATE a "procesando" → guarda txId y timestamp → timeout 1.2–2s → NAVIGATE a "exito".
- Guardias en Confirmar/Éxito/Monto para redirigir si falta state requerido.
- `App.tsx` usa `key={currentScreen}` para forzar remount por pantalla y `StepBar` con progreso 25/50/75/100.
- Bottom nav visible en home y transferencias.

## 7. HTML y estilos
- `index.html` mínimo en raíz (Tailwind CDN + Inter + monta `#root`).
- Prototipo completo preservado en [docs/mockup.html](docs/mockup.html) como referencia visual.
- Estilos comunes en [src/index.css](src/index.css): spinner, keypad, tarjetas, gradientes, botones.

## 8. Cambios relevantes realizados
- Instalación de `react`, `react-dom`, `@types/react`, `@types/react-dom` (v19).
- `tsconfig.json`: añadido `"jsx": "react-jsx"` y strict ya activo.
- `index.html`: reemplazado por shell mínimo; prototipo movido a `docs/mockup.html`.
- Estado global y pantallas React creados desde cero.
- Pruebas unitarias y de componente añadidas.
- Guardia adicional en MontoTransferir para evitar estados inconsistentes.

## 9. QA — Estrategia de pruebas y cobertura

### Enfoque general
- **Pirámide de pruebas**: base de pruebas unitarias (lógica pura), capa de pruebas de componente (rendering + interacciones), integración a través del Context compartido.
- **Tipos aplicados**: pruebas de camino feliz, pruebas negativas (entradas inválidas, estados incompletos), pruebas de frontera (boundaries en límites de validación).
- **Herramienta**: Vitest 4.1 + @testing-library/react + @testing-library/jest-dom + @vitest/coverage-v8.
- **Selección de elementos**: preferencia por `data-testid`, `aria-label` y texto visible; evitar acceso por clases o estructura interna del DOM.
- **Mocks**: `vi.useFakeTimers()` para el ciclo asíncrono de `completeTransfer`; sin mocks de módulos externos no necesarios.

### Estructura de suites
| Archivo de test | Descripción | Nº tests |
|---|---|---|
| `tests/utils/format.test.ts` | `formatCOP`, `formatDate`, `generateTxId` | 12 |
| `tests/utils/validators.test.ts` | `validateBalance`, `validateLimits`, `validateDescription`, `isSearchQueryValid`, `filterBeneficiaries` | 31 |
| `tests/context/TransferContext.test.tsx` | Acciones del reducer, `completeTransfer` con fake timers, `reset` | 16 |
| `tests/App.test.tsx` | Shell de navegación, layout condicional (chrome / no-chrome), StepBar | 14 |
| `tests/features/ProductoOrigenScreen.test.tsx` | Listado de cuentas, selección, enmascarado | 5 |
| `tests/features/ProductoDestinoScreen.test.tsx` | Búsqueda ≥3 chars, filtrado, estado vacío, selección | 10 |
| `tests/features/MontoTransferirScreen.test.tsx` | Keypad, validación saldo, límites, descripción, guardia | 17 |
| `tests/features/ConfirmarScreen.test.tsx` | Resumen, costo, editar, botón Transferir, guardias | 14 |
| `tests/features/ProcesandoScreen.test.tsx` | Spinner y texto | 4 |
| `tests/features/ExitoScreen.test.tsx` | Datos de comprobante, acciones, guardia | 15 |
| `tests/features/DashboardScreen.test.tsx` | Saludo, saldo, productos, acciones rápidas | 10 |
| `tests/features/TransferenciasScreen.test.tsx` | Tipos de transferencia, navegación | 5 |
| `tests/shared/components.test.tsx` | Logo, MainHeader, SubflowHeader, StepBar, BottomNav | 15 |
| **Total** | | **168 tests** |

### Cobertura final (v8)
| Métrica | Resultado | Umbral |
|---|---|---|
| Statements | **94.55%** | 90% ✅ |
| Branches | **94.52%** | 90% ✅ |
| Functions | **94.66%** | 90% ✅ |
| Lines | **96.75%** | 90% ✅ |

Informe HTML disponible en `coverage/index.html` tras ejecutar `npm run test:coverage`.

### Comandos de prueba
```bash
# Ejecutar todos los tests en modo run (sin watch)
npm run test:run

# Ejecutar con informe de cobertura
npm run test:coverage
```

---

## 10. Matriz Requisito → Casos de prueba

Los requisitos provienen del épico "Transferencia Interbancaria" del documento de requerimientos del proyecto.

| ID | Descripción del requisito | Archivos de test relacionados | Casos representativos |
|---|---|---|---|
| **R1** | Listar solo cuentas origen activas, enmascaradas, con saldo disponible | `ProductoOrigenScreen.test.tsx` | "should render all accounts", "should display masked account numbers", "should display available balance" |
| **R2** | Selección de beneficiario con búsqueda tipo "contiene" activada a partir de 3 caracteres | `ProductoDestinoScreen.test.tsx`, `validators.test.ts` | "should show all when query < 3 chars", "should filter with ≥ 3 chars", "should be case-insensitive", "should show Sin resultados on no match" |
| **R3** | Validar que saldo de cuenta ≥ monto + costo de transferencia | `validators.test.ts`, `MontoTransferirScreen.test.tsx` | "should reject when amount + cost > balance", "should accept exact boundary amount + cost = balance", "negative: button disabled when insufficient balance" |
| **R4** | Mostrar costo de transacción en pantalla de monto | `MontoTransferirScreen.test.tsx` | "should display transfer cost $12.350" |
| **R5** | Respetar límites: por transacción (2 M), diario (5 M), mensual (20 M) | `validators.test.ts`, `MontoTransferirScreen.test.tsx` | "should reject amount > maxPerTransaction", "should reject overDaily limit", "should reject overMonthly limit", boundary on each limit |
| **R6** | Descripción opcional: 0–60 caracteres, charset permitido (letras, dígitos, espacios, puntuación básica) | `validators.test.ts`, `MontoTransferirScreen.test.tsx` | "should allow empty description", "should reject description > 60 chars", "should reject invalid chars", "should show error-description in UI" |
| **R7** | Verificación motor de seguridad (out of scope para prototipo SPA) | — | No implementado en el prototipo; fuera del alcance definido |
| **R8** | Resumen antes de confirmar: monto, beneficiario, cuenta origen, costo, total, campos editables | `ConfirmarScreen.test.tsx` | "should display amount", "should display beneficiary name/bank/masked num", "should display source account", "should display total debit", "should render edit buttons", "should fire navigation on edit click" |
| **R9** | Procesamiento: pantalla intermedia + navegación a pantalla de éxito | `ProcesandoScreen.test.tsx`, `ConfirmarScreen.test.tsx`, `TransferContext.test.tsx` | "should render spinner", "should call completeTransfer on button click", "completeTransfer navigates to procesando then exito after delay" |
| **R10** | Comprobante de éxito: datos de la transacción, descargar, compartir | `ExitoScreen.test.tsx` | "should display txId", "should display formatted date", "should render Descargar button", "should render Compartir button", "should reset and navigate on Finalizar", "should navigate to transferencias on Otra transferencia" |
| **R11** | Notificación al beneficiario (out of scope para prototipo SPA) | — | No implementado en el prototipo; fuera del alcance definido |
| **Flujos alternos** | Guardias: sin cuenta, sin beneficiario, monto 0, intento de acceso directo a pantallas intermedias | `ConfirmarScreen.test.tsx`, `ExitoScreen.test.tsx`, `MontoTransferirScreen.test.tsx` | "should not render summary when selectedAccount is missing", "should not render receipt when no txId", "should disable Continuar when amount is 0" |

### Nota sobre R7 y R11
Ambos requisitos dependen de integraciones externas (motor de seguridad bancario y sistema de notificaciones) que están fuera del alcance del prototipo SPA de front-end. Se documentan como _no implementados_ y quedan pendientes para cuando existan endpoints de backend disponibles.

---

## 11. Cambios funcionales introducidos durante el QA

Para que los casos de prueba pudieran cubrir las reglas de negocio establecidas en los requisitos, se introdujeron los siguientes cambios en el código de producción:

| Archivo | Cambio | Motivo |
|---|---|---|
| `src/shared/utils/validators.ts` | **Archivo nuevo**: `validateBalance`, `validateLimits`, `validateDescription`, `isSearchQueryValid`, `filterBeneficiaries` | Centralizar validaciones R2, R3, R5 y R6 en funciones puras testeables |
| `src/context/TransferContext.tsx` | Campo `description` en estado; acción `SET_DESCRIPTION`; callback `setDescription` | R6: soporte para descripción opcional en el flujo |
| `src/features/monto-transferir/MontoTransferirScreen.tsx` | Usa `validateBalance`, `validateLimits`, `validateDescription`; campo de descripción con `data-testid`s | R3/R5/R6: validaciones visibles en UI |
| `src/features/producto-destino/ProductoDestinoScreen.tsx` | Usa `filterBeneficiaries` (regla ≥3 chars); `data-testid` en input, items y estado vacío | R2: búsqueda activada a partir de 3 caracteres |
| `src/features/producto-origen/ProductoOrigenScreen.tsx` | `data-testid="account-item-{id}"` en cada botón de cuenta | R1: selección de cuenta testeable |

---

## 12. Cómo validar manualmente
1) `npm run dev` y abrir el dev server.
2) Flujo feliz: Home → Transferencias → elegir cuenta → elegir beneficiario → ingresar monto válido → Confirmar → Transferir → Procesando → Éxito.
3) Caso inválido: ingresar monto que supere saldo + costo, verificar mensaje de error y botón deshabilitado.
4) Desde Éxito: probar "Otra transferencia" (resetea y vuelve a transferencias) y "Finalizar" (resetea y vuelve a home).

## 13. Requisitos cumplidos
- React 19 + TS estricto + Vite + Vitest.
- Arquitectura feature-based, alias `@/*` en Vite y TS.
- Maquetación alineada con mockup HTML preservado.
- Flujo completo de transferencias con validaciones y estados.
- **168 pruebas automatizadas en 13 suites, todas en verde**.
- **Coverage: statements 94.55 %, branches 94.52 %, functions 94.66 %, lines 96.75 %** (umbral 90 % ✅).
- Documentación del proceso y matriz requisito → tests en este README.

--- 

**Versión**: 1.1.0  
**Última actualización**: 2026-03-29
**Mantenido por**: Maksym Kostashenko - Fast Track Development Team