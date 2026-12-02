'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { Check } from 'lucide-react'
import { urlFor } from '@/sanity/lib/image'
import { PaginaPrincipalData } from '@/sanity/lib/types'

const destaques = [
  'Atendimento clínico domiciliar',
  'Vacinas e coleta de exames',
  'Curativos e aplicações',
  'Experiência em emergências',
]

export default function Sobre({ data }: { data: PaginaPrincipalData }) {
  const [imageLoaded, setImageLoaded] = useState(false)
  const sobreImgUrl = data?.imagemSobre
    ? urlFor(data.imagemSobre).width(640).height(640).url()
    : '/og-image.png'

  return (
    <section
      id="sobre"
      className="border-b border-[var(--color-rule)] bg-white py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="rounded-xl border border-[var(--color-rule-strong)] bg-[var(--color-ground)] p-3 sm:p-4">
            <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-[var(--color-surface-sage)]">
              {!imageLoaded && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 animate-pulse bg-[var(--color-surface-sage)]"
                />
              )}
              <Image
                src={sobreImgUrl}
                alt="Foto de perfil do Dr. Vinícius Andrade da Fonseca João"
                width={640}
                height={640}
                className={`h-full w-full object-cover transition-opacity duration-300 ${
                  imageLoaded ? 'opacity-100' : 'opacity-0'
                }`}
                onLoad={() => setImageLoaded(true)}
              />
            </div>
            <div className="mt-3 flex items-center justify-between px-1 text-xs font-semibold text-[var(--color-ink-secondary)]">
              <span>Médico Veterinário Responsável</span>
              <span className="font-bold text-[var(--color-amber-seal)] tabular-nums">
                CRMV-SP 73773
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-[var(--color-ink)] sm:text-4xl">
            Dr. Vinícius Fonseca
          </h2>
          <p className="mt-1.5 text-base font-semibold text-[var(--color-pine)]">
            Médico Veterinário (CRMV-SP 73773)
          </p>

          <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-[var(--color-ink-secondary)] sm:text-[17px]">
            <p>
              Minha paixão é cuidar da saúde e do bem-estar dos animais,
              oferecendo um atendimento de excelência com a conveniência e a
              tranquilidade que só o ambiente familiar proporciona.
            </p>
            <p>
              Com mais de três anos de experiência prática em clínicas,
              internações e emergências, dedico-me hoje ao atendimento
              domiciliar de cães e gatos, focando em um serviço completo e
              humanizado para o seu pet.
            </p>
          </div>

          <ul className="mt-8 grid grid-cols-1 border-t border-l border-[var(--color-rule)] sm:grid-cols-2">
            {destaques.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 border-r border-b border-[var(--color-rule)] bg-[var(--color-ground)] px-4 py-3.5 text-sm font-semibold text-[var(--color-ink)]"
              >
                <Check
                  size={17}
                  className="shrink-0 text-[var(--color-pine)]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
