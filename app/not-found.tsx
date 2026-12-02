'use client'

import Link from 'next/link'
import { ArrowLeft, Stethoscope } from 'lucide-react'
import Header from './components/Header'
import Footer from './components/Footer'

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex flex-grow items-center justify-center bg-[var(--color-ground)] px-4 pt-36 pb-24 sm:px-6">
        <div className="w-full max-w-xl rounded-lg border border-[var(--color-rule-strong)] bg-white p-8 sm:p-10">
          <div className="flex items-center justify-between border-b border-[var(--color-rule)] pb-4">
            <span className="inline-flex items-center gap-2 text-sm font-bold text-[var(--color-amber-seal)] tabular-nums">
              <Stethoscope size={16} aria-hidden="true" />
              Erro 404
            </span>
            <span className="text-xs font-semibold text-[var(--color-ink-secondary)] tabular-nums">
              CRMV-SP 73773
            </span>
          </div>

          <h1 className="mt-6 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-[var(--color-ink)] sm:text-4xl">
            Página não encontrada
          </h1>

          <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-secondary)]">
            O endereço que você acessou não existe ou foi movido. Volte para a
            página inicial para consultar os serviços ou agendar atendimento
            domiciliar.
          </p>

          <div className="mt-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-md bg-[var(--color-pine)] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-pine-hover)]"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Voltar para a Página Inicial</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
