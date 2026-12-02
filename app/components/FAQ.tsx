'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'

const faqList: { pergunta: string; resposta: string }[] = [
  {
    pergunta: 'Quais serviços são oferecidos no atendimento domiciliar?',
    resposta:
      'Realizo consultas clínicas completas, aplicação de vacinas importadas, coleta de exames, curativos, administração de medicamentos, fluidoterapia e orientações sobre nutrição e bem-estar para cães e gatos.',
  },
  {
    pergunta: 'É seguro vacinar meu pet em casa?',
    resposta:
      'Sim, totalmente seguro. As vacinas são armazenadas e transportadas em caixas térmicas com controle de temperatura, garantindo 100% de sua eficácia e segurança, além de evitar o estresse do transporte para o seu pet.',
  },
  {
    pergunta: 'Como funciona o agendamento de uma consulta?',
    resposta:
      'O agendamento é simples e pode ser feito por WhatsApp, ligação ou e-mail. Basta informar o nome do pet, a queixa principal, o endereço e a sua disponibilidade de horário para combinarmos a visita.',
  },
  {
    pergunta: 'Quais animais você atende?',
    resposta:
      'No momento, o atendimento é focado em cães e gatos de todas as idades, de filhotes a idosos.',
  },
  {
    pergunta: 'Quais são as formas de pagamento?',
    resposta:
      'Aceito Pix, dinheiro e cartões de crédito e débito das principais bandeiras. O pagamento é realizado ao final da consulta.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section
      id="faq"
      className="border-b border-[var(--color-rule)] bg-white py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-[var(--color-ink)] sm:text-4xl">
            Dúvidas Comuns
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-secondary)]">
            Respostas para as perguntas mais frequentes sobre o atendimento
            domiciliar.
          </p>

          <div className="mt-8 rounded-lg border border-[var(--color-rule-strong)] bg-[var(--color-ground)] p-5">
            <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--color-ink)]">
              Ainda com dúvidas?
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
              Se sua pergunta não foi respondida, entre em contato diretamente.
              Terei prazer em ajudar.
            </p>
            <a
              href="https://wa.me/5513991298550?text=Ol%C3%A1%21+Tenho+uma+d%C3%BAvida+que+n%C3%A3o+encontrei+no+site."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-md bg-[var(--color-pine)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-pine-hover)]"
            >
              <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
              <span>Falar pelo WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="divide-y divide-[var(--color-rule)] border-y border-[var(--color-rule-strong)]">
            {faqList.map((item, i) => {
              const isOpen = i === openIndex
              return (
                <div key={item.pergunta}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left font-[family-name:var(--font-display)] text-base font-bold text-[var(--color-ink)] transition-colors hover:text-[var(--color-pine)] sm:text-lg"
                      aria-expanded={isOpen}
                    >
                      <span>{item.pergunta}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[var(--color-amber-seal)] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 pr-8 text-sm leading-relaxed text-[var(--color-ink-secondary)] sm:text-base">
                          {item.resposta}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
