"use client"

import { useEffect, useMemo, useState, type ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, X } from "lucide-react"

const NavLink = ({
  href,
  children,
  icon,
  external,
}: {
  href: string
  children: ReactNode
  icon?: ReactNode
  external?: boolean
}) => {
  const className =
    "inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-zinc-200/80 transition hover:bg-white/5 hover:text-zinc-50 border border-transparent hover:border-white/10"

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {icon}
        {children}
      </a>
    )
  }

  return (
    <Link href={href} className={className}>
      {icon}
      {children}
    </Link>
  )
}

export const NavbarComponent = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12)
    }

    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const links = useMemo(
    (): Array<{ label: string; href: string; icon?: ReactNode; external?: boolean }> => [
      { label: "Início", href: "/" },
      { label: "VPS Gamer", href: "/vps-gamer" },
      { label: "Dedicados", href: "/dedicado" },
      { label: "Minecraft", href: "/minecraft" },
      { label: "FiveM", href: "/fivem" },
    ],
    [],
  )

  return (
    <header
      className={[
        "sticky top-0 z-40",
        scrolled ? "bg-black/55 backdrop-blur-xl" : "bg-transparent",
      ].join(" ")}
    >
      <nav className="mx-auto max-w-7xl px-4 py-4 relative">
        <div className="relative rounded-2xl border border-white/10 bg-black/35 px-4 py-3">
          <div className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_20%_10%,rgba(168,85,247,0.25),transparent_55%)] opacity-60" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px rounded-2xl bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
          <div className="relative flex justify-between items-center gap-4">
          <Link className="flex items-center relative group" href="/" onClick={() => setIsOpen(false)}>
            <div className="absolute inset-0 rounded-xl bg-violet-500/10 blur-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="relative h-9 w-[180px]">
              <Image
                src="/hostcloudbr-logo.svg"
                alt="HostCloudBR"
                width={180}
                height={44}
                className="h-8 w-auto"
                priority
                unoptimized
              />
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-2">
            {links.map((item) => (
              <NavLink key={item.label} href={item.href} icon={item.icon} external={item.external}>
                {item.label}
              </NavLink>
            ))}

            <Link
              href="/vps-gamer#plans"
              className="ml-2 inline-flex h-10 items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-purple-600 px-5 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Ver planos
            </Link>
          </div>

          <button
            className="lg:hidden relative w-10 h-10 flex items-center justify-center rounded-xl transition-colors hover:bg-white/5 focus:outline-none"
            aria-label="Abrir menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((prev) => !prev)}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        </div>

        {isOpen && (
          <div className="lg:hidden mt-3 rounded-2xl border border-white/10 bg-black/50 backdrop-blur-md p-3 shadow-2xl">
            <div className="space-y-2">
              {links.map((item) => (
                <div key={item.label} className="w-full">
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-xl p-3 text-zinc-200/90 transition-colors hover:bg-white/5 hover:text-zinc-50"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.icon}
                      <span>{item.label}</span>
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="flex items-center gap-2 rounded-xl p-3 text-zinc-200/90 transition-colors hover:bg-white/5 hover:text-zinc-50"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.icon}
                      <span>{item.label}</span>
                    </Link>
                  )}
                </div>
              ))}

              <Link
                href="/vps-gamer#plans"
                className="mt-2 inline-flex h-11 w-full items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 text-sm font-semibold text-white transition hover:opacity-90"
                onClick={() => setIsOpen(false)}
              >
                Ver planos
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
