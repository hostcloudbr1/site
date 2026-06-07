import { plans } from "./plans"
import type React from "react"
import { CyberPlanCard } from "@/components/cyber-plan-card"
import {
  Server,
  Shield,
  Zap,
  Globe,
  Info,
} from "lucide-react"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "VPS Gamer no Brasil | HostCloudBR",
  description:
    "VPS Gamer com foco em estabilidade, baixa latência e proteção em camadas. Confira os planos disponíveis.",
  keywords: ["hostcloudbr", "vps gamer", "vps brasil", "anti-ddos", "baixa latência"],
  openGraph: {
    title: "VPS Gamer | HostCloudBR",
    description: "VPS Gamer com foco em estabilidade, baixa latência e proteção em camadas.",
    images: ["/hostcloudbr-logo.svg"],
  },
}

// Schema.org para o Google
const parseBRL = (value: string) => Number.parseFloat(value.replaceAll(".", "").replace(",", "."))
const getPriceRange = () => {
  const prices = plans
    .map((p) => parseBRL(p.price))
    .filter((n) => Number.isFinite(n))
  const low = prices.length ? Math.min(...prices) : 0
  const high = prices.length ? Math.max(...prices) : 0
  return { low, high }
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "VPS Gamer HostCloudBR",
  "image": "https://hostcloudbr.com/hostcloudbr-logo.svg",
  "description": "VPS Gamer com foco em estabilidade, baixa latência e proteção em camadas.",
  "brand": {
    "@type": "Brand",
    "name": "HostCloudBR"
  },
  "offers": {
    "@type": "AggregateOffer",
    "lowPrice": String(getPriceRange().low.toFixed(2)),
    "highPrice": String(getPriceRange().high.toFixed(2)),
    "priceCurrency": "BRL",
    "offerCount": plans.length,
    "availability": "https://schema.org/InStock"
  }
};

// Componente de botão otimizado
const OptimizedButton = ({
  children,
  href,
  className = "",
}: {
  children: React.ReactNode
  href?: string
  className?: string
}) => {
  const baseClasses =
    "inline-flex items-center justify-center px-6 py-3 rounded-xl font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-violet-400/60"
  const enabledClasses =
    "bg-gradient-to-r from-violet-600 to-purple-600 hover:opacity-90 text-white"

  const finalClasses = `${baseClasses} ${enabledClasses} ${className}`

  return (
    <Link href={href || "#"} target="_blank" rel="noopener noreferrer" className={finalClasses}>
      {children}
    </Link>
  )
}

const StatsGrid = () => (
  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-12">
    <div className="text-center p-4 bg-white/5 rounded-2xl border border-white/10">
      <div className="text-2xl font-bold text-zinc-100">SLA</div>
      <div className="text-sm text-zinc-400">Conforme contrato</div>
    </div>
    <div className="text-center p-4 bg-white/5 rounded-2xl border border-white/10">
      <div className="text-2xl font-bold text-zinc-100">Baixa</div>
      <div className="text-sm text-zinc-400">Latência</div>
    </div>
    <div className="text-center p-4 bg-white/5 rounded-2xl border border-white/10">
      <div className="text-2xl font-bold text-zinc-100">Suporte</div>
      <div className="text-sm text-zinc-400">Canal oficial</div>
    </div>
    <div className="text-center p-4 bg-white/5 rounded-2xl border border-white/10">
      <div className="text-2xl font-bold text-zinc-100">Rede</div>
      <div className="text-sm text-zinc-400">Estável</div>
    </div>
  </div>
)

const FeaturesGrid = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-16">
    {[
      { icon: <Server />, title: "Recursos Dedicados", desc: "CPU, RAM e armazenamento exclusivos" },
      { icon: <Shield />, title: "Proteção em camadas", desc: "Cloudflare + Rocket Network + XDP" },
      { icon: <Zap />, title: "Performance", desc: "Stack otimizada para estabilidade" },
      { icon: <Globe />, title: "Baixa latência", desc: "Rotas pensadas para melhorar o ping" }
    ].map((f, i) => (
      <div key={i} className="text-center p-6 bg-white/5 rounded-2xl border border-white/10">
        <div className="text-violet-300 mb-4 flex justify-center">
          {f.icon}
        </div>
        <h3 className="font-bold text-zinc-100 text-lg mb-2">{f.title}</h3>
        <p className="text-zinc-400 text-sm">{f.desc}</p>
      </div>
    ))}
  </div>
)

export default function VpsGamer() {
  return (
    <div className="min-h-screen bg-[#05020a] text-zinc-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div aria-hidden className="fixed inset-0 z-0">
        <div className="absolute inset-0 grid-lines opacity-30" />
        <div className="absolute inset-0 mesh-gradient" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/60 to-black" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <section className="pt-20 md:pt-32 pb-16">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-200 text-sm font-medium mb-6">
              <div className="w-2 h-2 bg-violet-400 rounded-full mr-2" />
              VPS Gamer • HostCloudBR
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-zinc-100 mb-6">
              <span className="bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
                VPS Gamer
              </span>{" "}
              de Alta Performance
            </h1>
            <p className="text-xl text-zinc-400 mb-12 max-w-3xl mx-auto">
              Planos pensados para jogos e aplicações com foco em estabilidade e baixa latência.
            </p>
            <StatsGrid />
          </div>
        </section>

        <section className="pb-16">
          <FeaturesGrid />
        </section>

        <section className="pb-16" id="plans">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-100 mb-4">Escolha seu Plano</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Selecione o plano ideal e siga para o suporte/contratação.
            </p>
          </div>
          <div className="max-w-6xl mx-auto space-y-6">
            {plans.map((plan, index) => (
              <CyberPlanCard
                key={plan.name}
                name={plan.name}
                ram={plan.description.ram}
                cores={plan.description.cores}
                ssd={plan.description.ssd}
                price={plan.price}
                link={plan.link || ""}
                additionalFeatures={plan.description.attrs}
                index={index}
              />
            ))}
          </div>
        </section>

        <section className="pb-16">
          <div className="max-w-4xl mx-auto">
            <div className="rounded-3xl p-8 md:p-10 border border-white/10 bg-white/5">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-violet-500/10 text-violet-200 border border-violet-500/20">
                  <Info className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-zinc-100 mb-2">
                    Precisa de mais potência e recursos garantidos?
                  </h3>
                  <p className="text-zinc-400 mb-6">
                    Para projetos maiores (comunidades grandes, bots pesados, bancos de dados, multi-instâncias), o
                    Semi-Dedicado oferece mais CPU/RAM e mais previsibilidade.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Link
                      href="/dedicado"
                      className="inline-flex items-center justify-center px-6 py-3 rounded-xl font-semibold bg-gradient-to-r from-violet-600 to-purple-600 hover:opacity-90 text-white transition-opacity"
                    >
                      Ver Dedicados
                    </Link>
                    <Link
                      href="/minecraft"
                      className="inline-flex items-center justify-center px-6 py-3 rounded-xl font-semibold border border-white/10 text-zinc-100 bg-white/5 hover:bg-white/10 transition-colors"
                    >
                      Ver Minecraft
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Estático para SEO */}
        <section className="pb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-zinc-100">Dúvidas Frequentes</h2>
          </div>
          <div className="max-w-4xl mx-auto space-y-4">
            {[
              { q: "Onde ficam os servidores?", a: "A localização e a infraestrutura variam por produto. Consulte detalhes na página de infraestrutura." },
              { q: "Tem proteção DDoS?", a: "Sim. A proteção é em camadas e foca em estabilidade e disponibilidade." },
              { q: "Como contratar?", a: "Clique em contratar no plano desejado e siga pelo canal oficial de suporte." }
            ].map((f, i) => (
              <div key={i} className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                <h3 className="font-bold text-zinc-100 mb-2">{f.q}</h3>
                <p className="text-zinc-400">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="pb-24">
          <div className="bg-gradient-to-r from-purple-900/20 to-pink-900/20 rounded-3xl p-12 border border-purple-500/20 text-center">
            <h2 className="text-3xl font-bold mb-6">Precisa de um projeto customizado?</h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">Nossos consultores estão prontos para montar a infraestrutura ideal para sua comunidade ou empresa.</p>
            <OptimizedButton href="/dedicado" className="px-12 py-4 text-lg">
              Ver opções de dedicado
            </OptimizedButton>
          </div>
        </section>
      </div>
    </div>
  )
}
