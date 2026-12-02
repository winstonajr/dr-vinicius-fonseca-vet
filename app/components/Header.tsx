'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { Menu, X } from 'lucide-react'
import { useSmoothScroll } from '../hooks/useSmoothScroll'
import { useHideOnScroll } from '../hooks/useHideOnScroll'

const navLinks = [
  { href: '#inicio', label: 'Início' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#faq', label: 'Dúvidas' },
  { href: '#contato', label: 'Contato' },
]

const WHATSAPP_LINK =
  'https://api.whatsapp.com/send?phone=5513991298550&text=Ol%C3%A1%2C%20gostaria%20de+agendar+uma+consulta.'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const isHidden = useHideOnScroll()
  const { handleNavClick } = useSmoothScroll({
    onScrollStart: () => setIsMenuOpen(false),
  })

  useEffect(() => {
    const handleScroll = () => setIsMenuOpen(false)
    if (isMenuOpen) {
      window.addEventListener('scroll', handleScroll, { passive: true })
    }
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isMenuOpen])

  return (
    <motion.header
      className="fixed left-0 top-0 z-50 w-full bg-[var(--color-ground)]"
      animate={{ y: isHidden ? '-100%' : 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="border-b border-[var(--color-spruce-border)] bg-[var(--color-spruce)] text-[#E8EFEA]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-1.5 text-xs sm:px-6 sm:py-2 sm:text-[13px]">
          <span className="truncate font-medium text-[#CFE0D7]">
            <span className="sm:hidden">Veterinário domiciliar · Cães e gatos</span>
            <span className="hidden sm:inline">
              Atendimento veterinário domiciliar para cães e gatos
            </span>
          </span>
          <div className="flex shrink-0 items-center gap-4 tabular-nums sm:gap-6">
            <span className="font-bold text-[var(--color-amber-light)]">
              CRMV-SP 73773
            </span>
            <span className="hidden font-medium sm:inline">
              Todos os dias, 08h às 20h
            </span>
          </div>
        </div>
      </div>

      <div className="border-b border-[var(--color-rule)] bg-[var(--color-ground)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <a
            href="#inicio"
            onClick={(e) => handleNavClick(e, '#inicio')}
            aria-label="Voltar ao início da página"
            className="flex items-center gap-3 rounded-md text-[var(--color-ink)]"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[var(--color-spruce)] p-1.5">
              <Image
                src="/logo.png"
                width={32}
                height={32}
                alt="Logo Dr. Vinícius Fonseca"
                className="h-full w-full object-contain"
              />
            </span>
            <span className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight sm:text-xl">
              Dr. Vinícius Fonseca
            </span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            <nav
              className="flex items-center gap-6 lg:gap-8"
              aria-label="Navegação principal"
            >
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-sm font-semibold text-[var(--color-ink-secondary)] underline-offset-4 transition-colors hover:text-[var(--color-ink)] hover:underline"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Agendar consulta pelo WhatsApp"
              className="inline-flex items-center gap-2 rounded-md bg-[var(--color-pine)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-pine-hover)]"
            >
              <FaWhatsapp size={16} aria-hidden="true" />
              <span>Agendar Consulta</span>
            </a>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Agendar consulta pelo WhatsApp"
              className="inline-flex items-center gap-1.5 rounded-md bg-[var(--color-pine)] px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-pine-hover)]"
            >
              <FaWhatsapp size={16} aria-hidden="true" />
              <span>Agendar</span>
            </a>
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={isMenuOpen}
              className="rounded-md border border-[var(--color-rule)] bg-white p-2 text-[var(--color-ink)]"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden border-b border-[var(--color-rule-strong)] bg-white md:hidden"
          >
            <nav
              className="flex flex-col divide-y divide-[var(--color-rule)] px-4 py-2"
              aria-label="Navegação móvel"
            >
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="py-3.5 text-base font-semibold text-[var(--color-ink)]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
