
import type { ReactNode } from 'react'
import { Landmark, LockKeyhole } from 'lucide-react'
import artwork from '../assets/artwork.svg'

type AuthLayoutProps = {
  children: ReactNode
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <main className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      {/* Painel institucional */}
      <section className="relative flex min-h-[650px] flex-col overflow-hidden border-t-4 border-brand bg-shell px-7 py-10 text-white sm:px-12 lg:min-h-screen lg:px-16">
        {/* Marca */}
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand">
            <svg
              width="25"
              height="25"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 22S3 18 3 10V5l9-3 9 3v5c0 8-9 12-9 12Z M12 15l-3.4-3.3a2 2 0 0 1 3.4-2 2 2 0 0 1 3.4 2Z" />
            </svg>
          </div>

          <div>
            <h2 className="font-display text-[22px] leading-tight font-extrabold tracking-[-.065em]">
              Nascer<span className="text-signal">PB</span>
            </h2>
            <p className="mt-1 text-xs font-bold tracking-[.15em] text-white/70">
              REGISTRO E CIDADANIA
            </p>
          </div>
        </div>

        {/* Texto institucional */}
        <div className="mt-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/30 px-3 py-1.5 text-xs font-bold tracking-[.16em]">
            <span className="h-1.5 w-1.5 rounded-full bg-signal" />
            PLATAFORMA INSTITUCIONAL
          </span>

          <h1 className="mt-6 font-display text-[clamp(2.1rem,4.25vw,4.8rem)] leading-[1.065] font-extrabold tracking-[-.065em]">
            Todo nascimento.
            <span className="block text-signal">
              Um novo direito.
            </span>
          </h1>

          <p className="mt-5 max-w-md text-base leading-relaxed text-white/80">
            Conectando instituições para garantir o primeiro passo da
            cidadania: o registro de nascimento.
          </p>
        </div>

        {/* Ilustração institucional */}
        <div className="relative flex flex-1 items-center justify-center py-12">
          <img
            src={artwork}
            alt="Ilustração institucional do NascerPB"
            className="block w-full max-w-[570px] h-auto"
          />
        </div>

        {/* Identificação institucional */}
        <div className="flex items-center gap-3 border-t border-white/20 pt-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/30 bg-white/10">
            <Landmark size={20} />
          </div>

          <div>
            <p className="text-sm font-bold">Estado da Paraíba</p>
            <p className="text-sm text-white/70">
              Registro civil e proteção à infância
            </p>
          </div>
        </div>
      </section>

      {/* Painel de conteúdo */}
      <section className="flex min-h-screen flex-col bg-white px-6 py-10 sm:px-12 lg:px-16">
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-md">
            {children}
          </div>
        </div>

        <footer className="mx-auto flex w-full max-w-md flex-col gap-3 border-t border-line pt-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 NascerPB</span>

          <span className="flex items-center gap-2">
            <LockKeyhole size={12} aria-hidden="true" className="text-ink" />
            Acesso restrito
          </span>
        </footer>
      </section>
    </main>
  )
}
