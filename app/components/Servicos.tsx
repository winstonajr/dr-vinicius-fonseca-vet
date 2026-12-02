'use client'

import React from 'react'
import {
  Syringe,
  Stethoscope,
  ClipboardList,
  Droplet,
  PawPrint,
  ShieldCheck,
} from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'

const servicos: {
  icon: React.ElementType
  titulo: string
  descricao: string
  detalhe: string
}[] = [
  {
    icon: Stethoscope,
    titulo: 'Consulta Clínica Completa',
    descricao:
      'Avaliação detalhada da saúde do seu pet, tudo no conforto e segurança do seu lar.',
    detalhe: 'Cães e gatos',
  },
  {
    icon: Syringe,
    titulo: 'Vacinação Segura',
    descricao:
      'Protocolos de imunização atualizados com vacinas de alta qualidade e transporte refrigerado.',
    detalhe: 'Controle térmico',
  },
  {
    icon: ClipboardList,
    titulo: 'Coleta de Exames',
    descricao:
      'Coleta de sangue, urina e outros materiais para análise laboratorial, com o mínimo de estresse.',
    detalhe: 'Amostras em casa',
  },
  {
    icon: ShieldCheck,
    titulo: 'Curativos e Medicações',
    descricao:
      'Tratamento de feridas, troca de curativos e administração precisa de medicamentos prescritos.',
    detalhe: 'Procedimento local',
  },
  {
    icon: Droplet,
    titulo: 'Fluidoterapia de Suporte',
    descricao:
      'Terapia de reidratação para recuperação e suporte clínico em casos de desidratação.',
    detalhe: 'Suporte clínico',
  },
  {
    icon: PawPrint,
    titulo: 'Orientações e Bem-estar',
    descricao:
      'Aconselhamento sobre nutrição, comportamento e rotinas para uma vida longa e saudável.',
    detalhe: 'Prevenção contínua',
  },
]

export default function Servicos() {
  return (
    <section
      id="servicos"
      className="border-b border-[var(--color-rule)] bg-[var(--color-ground)] py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-[var(--color-ink)] sm:text-4xl">
              Serviços pensados para o seu melhor amigo
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-secondary)]">
              Ofereço um cuidado completo e humanizado, combinando a precisão
              técnica com a conveniência do atendimento domiciliar para cães e
              gatos.
            </p>

            <div className="mt-6 rounded-lg border border-[var(--color-rule-strong)] bg-[var(--color-surface-sage)] p-4">
              <p className="text-sm font-bold text-[var(--color-ink)]">
                Atestado de Viagem e Protocolos Preventivos
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                Além dos atendimentos clínicos, realizo emissão de atestado de
                saúde para viagem e atualização de carteira vacinal.
              </p>
            </div>

            <div className="mt-7">
              <p className="text-sm font-semibold text-[var(--color-ink)]">
                Pronto para cuidar do seu pet?
              </p>
              <a
                href="https://wa.me/5513991298550"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Agendar consulta pelo WhatsApp"
                className="mt-3 inline-flex items-center gap-2.5 rounded-md bg-[var(--color-pine)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-pine-hover)]"
              >
                <FaWhatsapp size={17} aria-hidden="true" />
                <span>Agendar Consulta</span>
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
          <ul className="divide-y divide-[var(--color-rule)] rounded-lg border border-[var(--color-rule-strong)] bg-white">
            {servicos.map((servico) => {
              const Icon = servico.icon
              return (
                <li
                  key={servico.titulo}
                  className="flex flex-col gap-4 p-5 transition-colors hover:bg-[#FAFBF9] sm:flex-row sm:items-start sm:justify-between sm:p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[var(--color-rule)] bg-[var(--color-ground)] text-[var(--color-pine)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--color-ink)]">
                        {servico.titulo}
                      </h3>
                      <p className="mt-1 max-w-xl text-sm leading-relaxed text-[var(--color-ink-secondary)] sm:text-[15px]">
                        {servico.descricao}
                      </p>
                    </div>
                  </div>

                  <span className="w-fit shrink-0 rounded border border-[var(--color-rule)] bg-[var(--color-ground)] px-2.5 py-1 text-xs font-semibold text-[var(--color-ink-secondary)]">
                    {servico.detalhe}
                  </span>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
