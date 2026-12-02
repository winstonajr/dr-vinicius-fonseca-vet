'use client'

import React from 'react'
import { FaWhatsapp, FaEnvelope, FaPhoneAlt } from 'react-icons/fa'

const metodosContato = [
  {
    icon: FaWhatsapp,
    title: 'WhatsApp',
    detail: '(13) 99129-8550',
    href: 'https://wa.me/5513991298550?text=Ol%C3%A1%21+Gostaria+de+agendar+uma+consulta.',
    ctaText: 'Iniciar Conversa',
    ariaLabel: 'Iniciar conversa no WhatsApp',
    primary: true,
  },
  {
    icon: FaPhoneAlt,
    title: 'Telefone',
    detail: '(13) 99129-8550',
    href: 'tel:+5513991298550',
    ctaText: 'Ligar Agora',
    ariaLabel: 'Ligar para o número',
    primary: false,
  },
  {
    icon: FaEnvelope,
    title: 'E-mail',
    detail: 'viniciusafjoao@gmail.com',
    href: 'mailto:viniciusafjoao@gmail.com',
    ctaText: 'Enviar E-mail',
    ariaLabel: 'Enviar um e-mail',
    primary: false,
  },
]

export default function Contato() {
  return (
    <section
      id="contato"
      className="bg-[var(--color-ground)] py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--color-rule)] pb-6 md:flex-row md:items-end">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-[var(--color-ink)] sm:text-4xl">
              Entre em Contato
            </h2>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-[var(--color-ink-secondary)]">
              Escolha a forma mais conveniente para você. Estou à disposição
              para agendar uma consulta ou esclarecer qualquer dúvida.
            </p>
          </div>
          <span className="text-sm font-semibold text-[var(--color-amber-seal)] tabular-nums">
            Atendimento das 08h às 20h
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 divide-y divide-[var(--color-rule)] rounded-lg border border-[var(--color-rule-strong)] bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
          {metodosContato.map((metodo) => {
            const Icon = metodo.icon
            return (
              <div
                key={metodo.title}
                className="flex flex-col justify-between p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <Icon
                      className="h-5 w-5 text-[var(--color-pine)]"
                      aria-hidden="true"
                    />
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--color-ink)]">
                      {metodo.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-base font-semibold text-[var(--color-ink-secondary)] tabular-nums">
                    {metodo.detail}
                  </p>
                </div>

                <div className="mt-6">
                  <a
                    href={metodo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={metodo.ariaLabel}
                    className={`inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-semibold transition-colors ${
                      metodo.primary
                        ? 'bg-[var(--color-pine)] text-white hover:bg-[var(--color-pine-hover)]'
                        : 'border border-[var(--color-rule-strong)] bg-[var(--color-ground)] text-[var(--color-ink)] hover:bg-[var(--color-surface-sage)]'
                    }`}
                  >
                    {metodo.ctaText}
                  </a>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
