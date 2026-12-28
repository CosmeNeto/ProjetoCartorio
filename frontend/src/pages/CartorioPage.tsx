
type CartorioPageProps = {
  onVoltar: () => void
}

export function CartorioPage({ onVoltar }: CartorioPageProps) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-white px-6">
      <h1 className="font-display text-2xl font-bold text-ink">
        Tela em desenvolvimento
      </h1>

      <button
        type="button"
        onClick={onVoltar}
        className="rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
      >
        Voltar
      </button>
    </main>
  )
}
