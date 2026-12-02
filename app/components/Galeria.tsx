'use client'

import React from 'react'
import Image from 'next/image'
import Marquee from 'react-fast-marquee'
import { urlFor } from '@/sanity/lib/image'
import { FotoGaleria } from '@/sanity/lib/types'

export default function Galeria({ images }: { images: FotoGaleria[] }) {
  if (!images || images.length === 0) {
    return null
  }

  return (
    <section
      id="galeria"
      className="border-b border-[var(--color-rule)] bg-white py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--color-rule)] pb-6 md:flex-row md:items-end">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-[var(--color-ink)] sm:text-4xl">
              Nossos Pacientes
            </h2>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-[var(--color-ink-secondary)]">
              Alguns momentos que capturam a essência do nosso trabalho:
              cuidado, profissionalismo e muito carinho.
            </p>
          </div>
          <p className="text-sm font-semibold text-[var(--color-pine)]">
            Atendimento em casa para cães e gatos
          </p>
        </div>
      </div>

      <div className="mt-10 w-full select-none">
        <Marquee pauseOnHover={false} speed={36} autoFill={true}>
          {images.map((image) => (
            <div
              key={image._id}
              className="mx-3 w-60 overflow-hidden rounded-lg border border-[var(--color-rule-strong)] bg-[var(--color-ground)] p-2 sm:w-64"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded bg-[var(--color-surface-sage)]">
                <Image
                  src={urlFor(image.imagem).width(960).height(1280).quality(80).url()}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          ))}
        </Marquee>
      </div>

      <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 rounded-lg border border-[var(--color-rule)] bg-[var(--color-ground)] p-5 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--color-ink)]">
              Seu pet pode ser o próximo!
            </h3>
            <p className="mt-1 text-sm text-[var(--color-ink-secondary)]">
              Cada atendimento é realizado com o máximo de cuidado e carinho.
              Agende uma consulta e proporcione o melhor para o seu companheiro.
            </p>
          </div>
          <a
            href="#agendamento"
            className="shrink-0 rounded-md border border-[var(--color-spruce)] px-4 py-2.5 text-sm font-semibold text-[var(--color-ink)] transition-colors hover:bg-[var(--color-spruce)] hover:text-white"
          >
            Como agendar
          </a>
        </div>
      </div>
    </section>
  )
}
