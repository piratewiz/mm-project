export function ProcesandoScreen() {
  return (
    <div
      className="flex flex-col flex-1 items-center justify-center gap-6"
      style={{ background: '#3C4F72', minHeight: '100%' }}
      data-testid="procesando-screen"
    >
      <div className="spinner" role="status" aria-label="Procesando transferencia" />
      <div className="text-center text-white">
        <p className="text-lg font-bold">Procesando tu transferencia de forma segura</p>
      </div>
    </div>
  );
}
