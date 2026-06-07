"use client"

import { useState, useEffect, useCallback } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  ArrowUpCircle,
  Heart,
  MessageCircle
} from "lucide-react"
import Image from "next/image"
import { useTheme } from "./theme-provider";

// Reusable component for footer links
const FooterLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link
    href={href}
    className="text-zinc-400 hover:text-violet-300 transition-colors duration-300 text-sm"
  >
    {children}
  </Link>
)

export const Footer = () => {
  const [isVisible, setIsVisible] = useState(false)
  const currentYear = new Date().getFullYear()
  const { theme } = useTheme();

  const toggleVisibility = useCallback(() => {
    setIsVisible(window.scrollY > 300)
  }, [])

  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility, { passive: true })
    return () => window.removeEventListener("scroll", toggleVisibility)
  }, [toggleVisibility])

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" })

  const sections = [
    {
      title: "Serviços",
      links: [
        { name: "VPS Gamer", url: "/vps-gamer" },
        { name: "Servidores Dedicados", url: "/dedicado" },
      ],
    },
    {
      title: "Jogos",
      links: [
        { name: "Minecraft", url: "/minecraft" },
        { name: "FiveM", url: "/fivem" },
        { name: "Palworld", url: "/games/palworld" },
      ],
    },
    {
      title: "Empresa",
      links: [
        { name: "Games", url: "/games" },
      ],
    },
  ]

  return (
    <footer className="relative bg-[#05020a] border-t border-white/10 overflow-hidden">
      {/* Background Glow - Only for dark mode */}
      <div className="absolute inset-0 z-0 pointer-events-none hidden dark:block">
        <div className="absolute top-0 left-1/4 w-1/2 h-full bg-gradient-to-r from-violet-500/10 via-transparent to-transparent opacity-60 blur-3xl"></div>
        <div className="absolute top-0 right-1/4 w-1/3 h-1/2 bg-gradient-to-l from-purple-500/10 via-transparent to-transparent opacity-60 blur-3xl"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Logo & About */}
          <div className="md:col-span-4">
            <Link href="/" className="inline-block mb-4">
              <Image
                src="/hostcloudbr-logo.svg"
                alt="HostCloudBR Logo"
                width={180}
                height={52}
                unoptimized
              />
            </Link>
            <p className="text-zinc-400 text-sm max-w-xs">
              Hospedagem e VPS com foco em desempenho, estabilidade e baixa latência.
            </p>
          </div>

          {/* Links */}
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {sections.map((section) => (
              <div key={section.title}>
                <h3 className="text-base font-semibold text-zinc-100 mb-4">{section.title}</h3>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <FooterLink href={link.url}>{link.name}</FooterLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10 text-sm text-zinc-500 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>&copy; {currentYear} HostCloudBR. Todos os direitos reservados.</p>
        </div>
      </div>


    </footer>
  )
}
