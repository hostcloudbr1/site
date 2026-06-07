"use client"

import { useState, useEffect } from "react"
import { Cpu, Zap, HardDrive, Network, ShoppingCart, Clock } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

interface CyberPlanCardProps {
  name: string
  ram: string
  cores: string
  ssd: string
  price: string
  link: string | null
  additionalFeatures?: string[]
  popular?: boolean
  index: number
}

export function CyberPlanCard({
  name,
  ram,
  cores,
  ssd,
  price,
  link,
  additionalFeatures = [],
  popular = false,
  index,
}: CyberPlanCardProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, index * 100)

    return () => clearTimeout(timer)
  }, [index])

  const uplink =
    additionalFeatures.find((f) => /gbps/i.test(f)) ??
    additionalFeatures.find((f) => /uplink/i.test(f)) ??
    "1Gbps"

  return (
    <div
      className={`transform transition-all duration-500 ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
    >
      <div className="w-full rounded-2xl p-0 border transition-all duration-300 group overflow-hidden relative bg-[#0F172A] border-[#1E293B] hover:border-violet-400/50 shadow-lg">
        {popular ? (
          <div className="absolute top-4 right-4 z-10 rounded-full bg-violet-500/10 border border-violet-500/25 px-3 py-1 text-xs font-bold text-violet-200">
            DESTAQUE
          </div>
        ) : null}

        <div className="p-6 lg:p-8 flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left min-w-[220px]">
            <div className="flex items-center gap-2 mb-2">
              <Image
                alt="AMD"
                className="h-4 w-auto brightness-0 invert opacity-70"
                loading="lazy"
                decoding="async"
                src="/amd-light.webp"
                width={64}
                height={16}
              />
            </div>
            <h3 className="text-2xl font-bold mb-1 text-white">{name}</h3>
            <p className="text-sm font-medium text-gray-400">VPS • HostCloudBR</p>
          </div>

          <div className="flex-1 w-full">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-4">
              <div className="flex flex-col items-center lg:items-start">
                <div className="flex items-center gap-2 text-xs uppercase font-bold mb-1 text-gray-500">
                  <Cpu width={14} height={14} aria-hidden="true" /> CPU
                </div>
                <div className="font-bold text-lg text-white">{cores}</div>
                <div className="text-xs text-gray-400">CPU dedicada</div>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <div className="flex items-center gap-2 text-xs uppercase font-bold mb-1 text-gray-500">
                  <Zap width={14} height={14} aria-hidden="true" /> RAM
                </div>
                <div className="font-bold text-lg text-white">{ram}</div>
                <div className="text-xs text-gray-400">Memória</div>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <div className="flex items-center gap-2 text-xs uppercase font-bold mb-1 text-gray-500">
                  <HardDrive width={14} height={14} aria-hidden="true" /> NVMe
                </div>
                <div className="font-bold text-lg text-white">{ssd}</div>
                <div className="text-xs text-gray-400">NVMe</div>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <div className="flex items-center gap-2 text-xs uppercase font-bold mb-1 text-gray-500">
                  <Network width={14} height={14} aria-hidden="true" /> Uplink
                </div>
                <div className="font-bold text-lg text-white">{uplink}</div>
                <div className="text-xs text-gray-400">Brasil</div>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row lg:flex-col items-center gap-4 min-w-[240px] border-t lg:border-t-0 lg:border-l pt-6 lg:pt-0 lg:pl-8 w-full lg:w-auto border-white/5">
            <div className="text-center lg:text-right w-full">
              <div className="flex items-baseline justify-center lg:justify-end gap-1">
                <span className="text-sm font-bold text-violet-300">R$</span>
                <span className="tabular-nums text-4xl font-bold text-white">{price}</span>
                <span className="text-sm text-gray-500">/mês</span>
              </div>
            </div>
            {link ? (
              <Link
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-white font-bold py-3 px-6 rounded-lg transition-all shadow-lg flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-purple-600 hover:opacity-90 shadow-purple-900/20"
              >
                <ShoppingCart width={18} height={18} aria-hidden="true" />
                Adicionar ao Carrinho
              </Link>
            ) : (
              <div className="w-full text-white/40 font-bold py-3 px-6 rounded-lg shadow-lg flex items-center justify-center gap-2 bg-white/5 border border-white/10">
                <ShoppingCart width={18} height={18} aria-hidden="true" />
                Indisponível
              </div>
            )}
          </div>
        </div>

        <div className="px-6 py-2 flex items-center justify-between text-[10px] font-mono border-t bg-[#0B1120] border-[#1E293B] text-gray-500">
          <div className="flex items-center gap-2">
            <Clock width={10} height={10} aria-hidden="true" /> Ativação após pagamento
          </div>
          <div className="uppercase tracking-widest hidden sm:block">BRASIL</div>
        </div>
      </div>
    </div>
  )
}
