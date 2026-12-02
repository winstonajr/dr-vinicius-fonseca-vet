'use client'

import React from 'react'
import { FaMoneyBillWave, FaCreditCard, FaPix } from 'react-icons/fa6'
import { FaWhatsapp } from 'react-icons/fa'

const metodosPagamento = [
  {
    icon: FaPix,
    title: 'Pix',
    description: 'Pagamento instantâneo e seguro.',
  },
  {
    icon: FaCreditCard,
    title: 'Cartão de Crédito/Débito',
    description: 'Aceitamos as principais bandeiras.',
  },
  {
    icon: FaMoneyBillWave,
    title: 'Dinheiro',
    description: 'Pagamento em espécie no local.',
  },
]

export default function FormasDePagamento() {
  return (
    <section
      id="formas-pagamento"
      className="border-b border-[var(--color-rule)] bg-[var(--color-ground)] py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-[var(--color-ink)] sm:text-4xl">
            Pagamento Facilitado
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-[var(--color-ink-secondary)]">
            Para sua total comodidade e segurança, o pagamento é realizado ao
            final da consulta através das seguintes formas:
          </p>

          <ul className="mt-7 divide-y divide-[var(--color-rule)] rounded-lg border border-[var(--color-rule-strong)] bg-white">
            {metodosPagamento.map((metodo) => {
              const Icon = metodo.icon
              return (
                <li
                  key={metodo.title}
                  className="flex items-center gap-4 px-5 py-4 sm:px-6"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[var(--color-rule)] bg-[var(--color-ground)] text-[var(--color-pine)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[var(--color-ink)]">
                      {metodo.title}
                    </h3>
                    <p className="text-sm text-[var(--color-ink-secondary)]">
                      {metodo.description}
                    </p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="flex flex-col justify-between rounded-lg border border-[var(--color-rule-strong)] bg-[var(--color-surface-sage)] p-6 sm:p-8 lg:col-span-5">
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--color-ink)]">
              Consulte Valores e Agende
            </h3>
            <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-secondary)]">
              O valor final da consulta pode variar com a localização. Entre em
              contato para receber um orçamento preciso e agendar o melhor
              horário para seu pet.
            </p>
          </div>

          <div className="mt-8">
            <a
              href="https://wa.me/5513991298550?text=Ol%C3%A1%21+Gostaria+de+consultar+o+valor+de+uma+consulta+e+verificar+a+disponibilidade+de+agendamento."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-md bg-[var(--color-pine)] px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[var(--color-pine-hover)] sm:w-auto"
            >
              <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
              <span>Consultar / Agendar</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
