'use client'

import React, { useState } from 'react'
import { MapPin, Clock4, DollarSign, Globe2 } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'

const cidades = [
  'São Vicente',
  'Santos',
  'Praia Grande',
  'Cubatão',
] as const

const infoItems: {
  icon: React.ElementType
  title: string
  description: string
}[] = [
  {
    icon: MapPin,
    title: 'Cidades Atendidas',
    description: 'São Vicente, Santos, Praia Grande e Cubatão.',
  },
  {
    icon: Clock4,
    title: 'Horários Flexíveis',
    description:
      'Atendimento 7 dias por semana, das 8h às 20h, sujeito à disponibilidade.',
  },
  {
    icon: DollarSign,
    title: 'Taxa de Deslocamento',
    description:
      'Uma taxa transparente é adicionada, calculada com base na sua localização.',
  },
  {
    icon: Globe2,
    title: 'Agendamento Simples',
    description:
      'Entre em contato por WhatsApp, ligação ou e-mail para agendar sua consulta.',
  },
]

export default function AreaDeAtendimento() {
  const [selectedCity, setSelectedCity] = useState<(typeof cidades)[number]>('São Vicente')

  const whatsappCityUrl = `https://wa.me/5513991298550?text=${encodeURIComponent(
    `Olá Dr. Vinícius, gostaria de verificar disponibilidade e taxa de deslocamento para atendimento em ${selectedCity}.`
  )}`

  return (
    <section
      id="area-atendimento"
      className="border-b border-[var(--color-rule)] bg-[var(--color-surface-sage)] py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14">
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-[var(--color-ink)] sm:text-4xl">
              Levando o cuidado veterinário até você
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-secondary)]">
              Atendo em diversas cidades da Baixada Santista, oferecendo
              flexibilidade para se adaptar à sua rotina e à necessidade do seu
              pet.
            </p>

            <div className="mt-7">
              <p className="text-sm font-bold text-[var(--color-ink)]">
                Selecione sua cidade para consultar disponibilidade:
              </p>
              <div
                className="mt-3 flex flex-wrap gap-2"
                role="group"
                aria-label="Cidades atendidas na Baixada Santista"
              >
                {cidades.map((cidade) => {
                  const isActive = selectedCity === cidade
                  return (
                    <button
                      key={cidade}
                      type="button"
                      onClick={() => setSelectedCity(cidade)}
                      aria-pressed={isActive}
                      className={`rounded-md border px-3.5 py-2 text-sm font-semibold transition-colors ${
                        isActive
                          ? 'border-[var(--color-spruce)] bg-[var(--color-spruce)] text-white'
                          : 'border-[var(--color-rule-strong)] bg-white text-[var(--color-ink)] hover:bg-[var(--color-ground)]'
                      }`}
                    >
                      {cidade}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={whatsappCityUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[var(--color-pine)] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-pine-hover)]"
            >
              <FaWhatsapp size={17} aria-hidden="true" />
              <span>Consultar visita em {selectedCity}</span>
            </a>
            <a
              href="#agendamento"
              className="border-b-2 border-[var(--color-amber-seal)] pb-0.5 text-sm font-bold text-[var(--color-ink)] transition-colors hover:text-[var(--color-pine)]"
            >
              Ver opções de agendamento
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <dl className="divide-y divide-[var(--color-rule)] rounded-lg border border-[var(--color-rule-strong)] bg-white">
            {infoItems.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="grid grid-cols-1 gap-2 p-5 sm:grid-cols-12 sm:items-center sm:gap-4 sm:p-6"
                >
                  <dt className="flex items-center gap-3 font-[family-name:var(--font-display)] text-base font-bold text-[var(--color-ink)] sm:col-span-5">
                    <Icon
                      size={18}
                      className="shrink-0 text-[var(--color-amber-seal)]"
                      aria-hidden="true"
                    />
                    <span>{item.title}</span>
                  </dt>
                  <dd className="text-sm leading-relaxed text-[var(--color-ink-secondary)] sm:col-span-7 sm:text-[15px]">
                    {item.description}
                  </dd>
                </div>
              )
            })}
          </dl>
        </div>
      </div>
    </section>
  )
}
