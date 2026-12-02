'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { FaWhatsapp } from 'react-icons/fa'
import { MapPin, Clock4, ShieldCheck } from 'lucide-react'
import { urlFor } from '@/sanity/lib/image'
import { PaginaPrincipalData } from '@/sanity/lib/types'
import { usePageReveal } from './PageRevealShell'

const fichaAgendamento = [
  { etapa: '01', titulo: 'Pet', detalhe: 'Nome e espécie' },
  { etapa: '02', titulo: 'Motivo', detalhe: 'Queixa ou vacina' },
  { etapa: '03', titulo: 'Local', detalhe: 'Endereço completo' },
  { etapa: '04', titulo: 'Visita', detalhe: 'Melhor dia e hora' },
]

const cidadesAtendidas = [
  'São Vicente',
  'Santos',
  'Praia Grande',
  'Cubatão',
]

export default function Hero({ data }: { data: PaginaPrincipalData }) {
  const [imageLoaded, setImageLoaded] = useState(false)
  const { notifyHeroReady } = usePageReveal()
  const heroImgUrl = data?.imagemHero
    ? urlFor(data.imagemHero).width(720).height(720).url()
    : '/og-image.png'

  const handleImageComplete = () => {
    setImageLoaded(true)
    notifyHeroReady()
  }

  return (
    <section
      id="inicio"
      className="border-b border-[var(--color-rule)] bg-[var(--color-ground)] pt-28 pb-14 sm:pt-32 md:pt-36 md:pb-20"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <h1 className="max-w-2xl font-[family-name:var(--font-display)] text-4xl font-extrabold leading-[1.04] tracking-[-0.03em] text-[var(--color-ink)] sm:text-5xl lg:text-[3.65rem]">
              Cuidado veterinário completo dentro da sua casa.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--color-ink-secondary)] sm:text-lg">
              Consultas clínicas, vacinação refrigerada, coleta de exames e
              fluidoterapia para cães e gatos em São Vicente, Santos, Praia
              Grande e Cubatão — sem o estresse do transporte até a clínica.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4 sm:gap-6">
              <a
                href="https://api.whatsapp.com/send?phone=5513991298550&text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20consulta."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-md bg-[var(--color-pine)] px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[var(--color-pine-hover)]"
              >
                <FaWhatsapp size={19} aria-hidden="true" />
                <span>Agendar consulta no WhatsApp</span>
              </a>

              <a
                href="#servicos"
                className="border-b-2 border-[var(--color-amber-seal)] pb-1 text-sm font-bold text-[var(--color-ink)] transition-colors hover:text-[var(--color-pine)] sm:text-base"
              >
                Ver serviços e cobertura
              </a>
            </div>
          </div>

          <div className="mt-10 rounded-lg border border-[var(--color-rule-strong)] bg-white p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-rule)] pb-3">
              <span className="text-sm font-bold text-[var(--color-ink)]">
                Dados para agilizar o agendamento pelo WhatsApp
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-pine)] tabular-nums">
                <Clock4 size={14} aria-hidden="true" />
                Resposta em horário de atendimento (08h às 20h)
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {fichaAgendamento.map((item) => (
                <div key={item.etapa}>
                  <span className="block text-xs font-bold text-[var(--color-amber-seal)] tabular-nums">
                    {item.etapa} — {item.titulo}
                  </span>
                  <span className="mt-0.5 block text-sm font-semibold text-[var(--color-ink)]">
                    {item.detalhe}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-[var(--color-rule-strong)] bg-[var(--color-surface-sage)] p-4 sm:p-5 lg:col-span-5">
          <div className="relative aspect-square w-full overflow-hidden rounded-lg border border-[var(--color-rule-strong)] bg-[#C7D5CD]">
            {!imageLoaded && (
              <div
                aria-hidden="true"
                className="absolute inset-0 animate-pulse bg-[#C7D5CD]"
              />
            )}
            <Image
              src={heroImgUrl}
              alt="Dr. Vinícius Fonseca realizando atendimento veterinário em domicílio"
              width={720}
              height={720}
              className={`h-full w-full object-cover transition-opacity duration-300 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              priority
              loading="eager"
              fetchPriority="high"
              onLoad={handleImageComplete}
              onError={handleImageComplete}
            />
          </div>

          <div className="mt-4 space-y-3">
            <div className="flex items-start justify-between gap-3 border-b border-[var(--color-rule-strong)] pb-3">
              <div>
                <p className="font-[family-name:var(--font-display)] text-base font-bold text-[var(--color-ink)]">
                  Dr. Vinícius Andrade da Fonseca João
                </p>
                <p className="text-xs font-medium text-[var(--color-ink-secondary)]">
                  Mais de 3 anos em clínicas, internações e emergências
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded bg-[var(--color-spruce)] px-2.5 py-1 text-xs font-bold text-[var(--color-amber-light)] tabular-nums">
                <ShieldCheck size={13} aria-hidden="true" />
                CRMV-SP 73773
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[var(--color-ink)]">
              <span className="inline-flex items-center gap-1.5 text-[var(--color-ink-secondary)]">
                <MapPin size={14} className="text-[var(--color-amber-seal)]" aria-hidden="true" />
                Cobertura:
              </span>
              <div className="flex flex-wrap gap-x-3 gap-y-1">
                {cidadesAtendidas.map((cidade) => (
                  <span key={cidade}>{cidade}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
