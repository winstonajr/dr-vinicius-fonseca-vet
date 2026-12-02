'use client'

import React from 'react'
import { FaWhatsapp } from 'react-icons/fa'
import { CheckCircle2 } from 'lucide-react'

const agendamentoPassos = [
  'Nome completo do seu pet',
  'Principal queixa ou motivo da consulta',
  'Endereço completo para o atendimento',
  'Sugestão de melhor dia e horário para a visita',
]

export default function Agendamento() {
  return (
    <section
      id="agendamento"
      className="border-b border-[var(--color-spruce-border)] bg-[var(--color-spruce)] py-16 text-[#F4F5F2] md:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Agende a Consulta do Seu Pet
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#CFE0D7] sm:text-lg">
            Agendar uma consulta domiciliar é simples. Para agilizar o
            atendimento, envie uma mensagem pelo WhatsApp ou e-mail com os
            dados ao lado.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href="https://wa.me/5513991298550?text=Ol%C3%A1%20Dr.%20Vin%C3%ADcius%2C%20gostaria%20de%20agendar%20uma%20consulta%20para%20meu%20pet."
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Agendar consulta pelo WhatsApp"
              className="inline-flex items-center gap-2.5 rounded-md bg-[var(--color-amber-seal)] px-6 py-3.5 text-base font-bold text-white transition-colors hover:bg-[#B25E1F]"
            >
              <FaWhatsapp className="text-xl" aria-hidden="true" />
              <span>Agendar via WhatsApp</span>
            </a>

            <div className="text-sm text-[#CFE0D7]">
              <span className="block">Ou envie um e-mail para</span>
              <a
                href="mailto:viniciusafjoao@gmail.com"
                className="font-semibold text-white underline underline-offset-4 hover:text-[var(--color-amber-light)]"
              >
                viniciusafjoao@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-lg border border-[#2C5A4D] bg-[#163B31] p-6 sm:p-8">
            <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-white">
              O que informar na primeira mensagem
            </h3>
            <ul className="mt-5 divide-y divide-[#254E42]">
              {agendamentoPassos.map((passo, idx) => (
                <li
                  key={passo}
                  className="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-amber-light)]"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium text-[#E8EFEA] sm:text-base">
                    <span className="mr-2 font-bold text-[var(--color-amber-light)] tabular-nums">
                      0{idx + 1}.
                    </span>
                    {passo}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-[#254E42] pt-4 text-xs leading-relaxed text-[#B9CEC3] sm:text-sm">
              Após o contato, você receberá a confirmação de horário, valor da
              consulta e detalhes da visita.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
