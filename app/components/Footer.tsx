'use client'

import React from 'react'
import Image from 'next/image'
import { FaFacebookF, FaInstagram, FaWhatsapp } from 'react-icons/fa'
import { useSmoothScroll } from '../hooks/useSmoothScroll'

const navLinks = [
  { href: '#inicio', label: 'Início' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#area-atendimento', label: 'Área de Atendimento' },
  { href: '#galeria', label: 'Galeria' },
  { href: '#agendamento', label: 'Agendamento' },
  { href: '#faq', label: 'Dúvidas Frequentes' },
]

const socialLinks = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/vet.vinicius_fonseca',
    icon: FaInstagram,
    disabled: false,
  },
  { name: 'Facebook', href: '#', icon: FaFacebookF, disabled: true },
  {
    name: 'WhatsApp',
    href: 'https://wa.me/5513991298550',
    icon: FaWhatsapp,
    disabled: false,
  },
]

const developerInfo = {
  name: 'Winston',
  link: 'https://instagram.com/win_ajr',
}

export default function Footer() {
  const { handleNavClick } = useSmoothScroll({})
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-[var(--color-spruce-border)] bg-[var(--color-spruce)] text-[#CFE0D7]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <a
              href="#inicio"
              onClick={(e) => handleNavClick(e, '#inicio')}
              className="inline-flex items-center gap-3 rounded-md"
            >
              <Image
                src="/logo.png"
                alt="Logo Dr. Vinícius Andrade"
                width={56}
                height={56}
                className="h-14 w-14 rounded-md object-contain"
              />
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-white">
                  Dr. Vinícius Andrade
                </h3>
                <p className="text-xs font-bold text-[var(--color-amber-light)] tabular-nums">
                  CRMV-SP 73773
                </p>
              </div>
            </a>
            <p className="max-w-xs text-sm leading-relaxed text-[#B9CEC3]">
              Cuidado veterinário domiciliar com profissionalismo e carinho na
              Baixada Santista.
            </p>
          </div>

          <div className="lg:col-span-5">
            <h4 className="font-[family-name:var(--font-display)] text-sm font-bold text-white">
              Navegação
            </h4>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="inline-block py-1 underline-offset-4 transition-colors hover:text-white hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-[family-name:var(--font-display)] text-sm font-bold text-white">
              Canais e Redes
            </h4>
            <p className="mt-3 text-sm text-[#B9CEC3] tabular-nums">
              (13) 99129-8550
            </p>
            <p className="mt-1 text-sm text-[#B9CEC3]">
              viniciusafjoao@gmail.com
            </p>
            <div className="mt-5 flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target={social.disabled ? '_self' : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={`${social.name}${social.disabled ? ' (em breve)' : ''}`}
                  onClick={(e) => social.disabled && e.preventDefault()}
                  className={`flex h-10 w-10 items-center justify-center rounded-md border border-[#2C5A4D] bg-[#163B31] text-lg transition-colors ${
                    social.disabled
                      ? 'cursor-not-allowed opacity-45'
                      : 'text-white hover:border-[var(--color-amber-light)] hover:text-[var(--color-amber-light)]'
                  }`}
                >
                  <social.icon aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-[#254E42] pt-6 text-xs text-[#9BB5A8] sm:flex-row">
          <p>
            © {currentYear} Dr. Vinícius Andrade. Todos os direitos reservados.
          </p>
          <p>
            Desenvolvido por{' '}
            <a
              href={developerInfo.link}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white underline-offset-4 hover:underline"
            >
              {developerInfo.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
