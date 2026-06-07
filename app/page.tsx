"use client"
import { useState, useEffect, useMemo } from "react"
import Link from "next/link"
import {
  Zap,
  Shield,
  Clock,
  Headphones,
  Globe,
  CheckCircle,
  Cpu,
  Trophy,
  Server,
  Bolt,
  MessageCircle,
  BookOpen,
  ArrowRight,
} from "lucide-react"

import { plans as vpsGamerPlans } from "@/app/vps-gamer/plans"
import { minecraftPlans } from "@/app/minecraft/plans"
import { dedicatedPlans } from "@/app/dedicado/plans"

// Componente de Loading otimizado
const LoadingSpinner = () => (
  <div className="min-h-screen bg-[#05020a] text-zinc-100 flex items-center justify-center">
    <div className="text-center">
      <div className="w-8 h-8 border-2 border-violet-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
      <p className="text-zinc-400">Carregando...</p>
    </div>
  </div>
)

const parseBRL = (value: string) => Number.parseFloat(value.replaceAll(".", "").replace(",", "."))
const formatMoney = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value)

const minNumber = (values: number[]) => {
  const valid = values.filter((n) => Number.isFinite(n))
  return valid.length ? Math.min(...valid) : 0
}

// Componente de Feature otimizado
const FeatureCard = ({ feature }: { feature: any }) => (
  <article className="p-6 rounded-2xl bg-[#0c0614]/55 backdrop-blur-sm border border-white/10 hover:border-violet-500/30 transition-all duration-300">
    <div className="flex items-center mb-4">
      <div className="p-3 rounded-xl bg-violet-500/10 text-violet-300 mr-4 border border-violet-500/20">
        {feature.icon}
      </div>
      <h3 className="text-xl font-bold text-zinc-100">{feature.title}</h3>
    </div>
    <p className="text-zinc-400 mb-4 text-sm leading-relaxed">{feature.description}</p>
    {feature.highlight && (
      <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-violet-500/10 text-violet-200 border border-violet-500/20">
        {feature.highlight}
      </div>
    )}
  </article>
)

type PriceCard = {
  title: string
  subtitle: string
  priceFrom: number
  href: string
  highlights: string[]
  badge?: string
}

const PriceCardItem = ({ item }: { item: PriceCard }) => (
  <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6">
    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(168,85,247,0.18),transparent_55%)] opacity-60" />
    <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-violet-600 to-purple-600" />
    <div className="relative">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-lg font-semibold text-zinc-100">{item.title}</div>
          <div className="mt-1 text-sm text-zinc-400">{item.subtitle}</div>
        </div>
        {item.badge ? (
          <div className="rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-200">
            {item.badge}
          </div>
        ) : null}
      </div>

      <div className="mt-6">
        <div className="text-sm text-zinc-400">A partir de</div>
        <div className="mt-1 text-3xl font-semibold text-zinc-100">{formatMoney(item.priceFrom)}</div>
        <div className="mt-1 text-xs text-zinc-500">por mês</div>
      </div>

      <div className="mt-6 space-y-2">
        {item.highlights.map((h) => (
          <div key={h} className="flex items-center gap-2 text-sm text-zinc-300">
            <CheckCircle className="h-4 w-4 text-violet-300" aria-hidden="true" />
            <span>{h}</span>
          </div>
        ))}
      </div>

      <div className="mt-7">
        <Link
          href={item.href}
          className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 text-sm font-semibold text-white transition hover:opacity-90"
        >
          Ver planos
        </Link>
      </div>
    </div>
  </div>
)

export default function HomePage() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const pricing = useMemo<PriceCard[]>(() => {
    const vpsGamerFrom = minNumber(vpsGamerPlans.map((p) => parseBRL(p.price)))
    const minecraftFrom = minNumber(minecraftPlans.map((p) => p.price))
    const dedicadoFrom = minNumber(dedicatedPlans.map((p) => p.price))

    return [
      {
        title: "VPS Gamer",
        subtitle: "Para FiveM, Minecraft, Rust e comunidade",
        priceFrom: vpsGamerFrom,
        href: "/vps-gamer",
        badge: "Mais escolhido",
        highlights: ["Anti-DDoS em camadas", "SSD NVMe", "Baixa latência"],
      },
      {
        title: "Servidores Dedicados",
        subtitle: "Bare metal para cargas altas e picos",
        priceFrom: dedicadoFrom,
        href: "/dedicado",
        highlights: ["Hardware dedicado", "Alta performance", "Rede estável"],
      },
      {
        title: "Minecraft",
        subtitle: "Java/Bedrock com recursos otimizados",
        priceFrom: minecraftFrom,
        href: "/minecraft",
        highlights: ["Proteção Anti-DDoS", "Painel web", "Backups"],
      },
    ]
  }, [])

  const whyChooseFeatures = useMemo(
    () => [
      {
        icon: <Shield className="h-6 w-6" />,
        title: "Proteção em camadas",
        description:
          "Mitigação e filtros para reduzir instabilidade e manter seus serviços acessíveis.",
        highlight: "Cloudflare + Rocket + XDP",
      },
      {
        icon: <Zap className="h-6 w-6" />,
        title: "Performance estável",
        description: "Recursos e stack voltados para consistência, especialmente em horários de pico.",
        highlight: "Baixa variação",
      },
      {
        icon: <Globe className="h-6 w-6" />,
        title: "Baixa latência",
        description: "Rotas e conectividade pensando no ping e na experiência do seu público.",
        highlight: "Brasil",
      },
      {
        icon: <Headphones className="h-6 w-6" />,
        title: "Suporte direto",
        description: "Atendimento objetivo para configurar, otimizar e resolver problemas com agilidade.",
        highlight: "Canal oficial",
      },
    ],
    [],
  )

  const guarantees = useMemo(
    () => [
      {
        icon: <Trophy className="h-8 w-8" />,
        title: "SLA 99.9%",
        description: "Garantia de uptime com compensação em caso de indisponibilidade",
      },
      {
        icon: <Clock className="h-8 w-8" />,
        title: "Setup em 5 minutos",
        description: "Servidor configurado e entregue em até 5 minutos após pagamento",
      },
      {
        icon: <Headphones className="h-8 w-8" />,
        title: "Suporte Premium",
        description: "Atendimento especializado 24/7 em português com técnicos qualificados",
      },
      {
        icon: <Shield className="h-8 w-8" />,
        title: "Segurança Total",
        description: "Proteção DDoS, firewall e monitoramento contínuo inclusos",
      },
    ],
    [],
  )

  if (!isLoaded) {
    return <LoadingSpinner />
  }

  return (
    <div className="min-h-screen bg-[#05020a] text-zinc-100">
      <div aria-hidden className="fixed inset-0 z-0">
        <div className="absolute inset-0 grid-lines opacity-30" />
        <div className="absolute inset-0 mesh-gradient" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/60 to-black" />
      </div>

      {/* Structured data for the page */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Hospedagem de Jogos no Brasil | HostCloudBR",
            description:
              "Hospedagem de alto desempenho com infraestrutura no Brasil, proteção Anti-DDoS e servidores otimizados para jogos",
            url: "https://hostcloudbr.com",
            breadcrumb: {
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: "https://hostcloudbr.com",
                },
              ],
            },
            provider: {
              "@type": "Organization",
              name: "HostCloudBR",
              url: "https://hostcloudbr.com",
            },
          }),
        }}
      />

      {/* Structured data for the service */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Hospedagem de Jogos VPS",
            description: "Serviços de hospedagem VPS otimizados para jogos com proteção Anti-DDoS",
            provider: {
              "@type": "Organization",
              name: "HostCloudBR",
            },
            areaServed: "BR",
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Planos de Hospedagem",
              itemListElement: pricing.map((plan) => ({
                "@type": "Offer",
                name: plan.title,
                description: plan.subtitle,
                price: plan.priceFrom.toFixed(2),
                priceCurrency: "BRL",
              })),
            },
          }),
        }}
      />

      {/* Hero Section */}
      <section className="relative px-4 pt-12 pb-16 z-10">
        <div className="max-w-6xl mx-auto">
          <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(168,85,247,0.22),transparent_55%)]" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,rgba(124,58,237,0.18),transparent_60%)]" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/10 via-black/30 to-black/70" />
            <div className="relative grid grid-cols-1 gap-10 p-8 md:p-12 items-center">
              <div className="text-center lg:text-left">
                <div className="inline-flex items-center gap-2 rounded-full bg-violet-500/10 border border-violet-500/20 px-4 py-2 text-xs sm:text-sm font-semibold text-violet-200">
                  <span className="h-2 w-2 rounded-full bg-violet-400" aria-hidden="true" />
                  HostCloudBR • Dark Infra
                </div>

                <h1 className="mt-6 text-4xl md:text-6xl font-bold leading-tight text-zinc-100">
                  Hospedagem e VPS com foco em estabilidade e baixa latência.
                </h1>
                <p className="mt-5 text-lg text-zinc-400 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  Estrutura em camadas e rotas otimizadas para deixar seu projeto mais estável no dia a dia.
                </p>

                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
                  <Link
                    href="/vps-gamer#plans"
                    className="w-full sm:w-auto inline-flex h-12 items-center justify-center px-7 rounded-xl font-semibold bg-gradient-to-r from-violet-600 to-purple-600 text-white hover:opacity-95 transition-opacity"
                  >
                    Ver planos
                    <ArrowRight className="h-4 w-4 ml-2" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/dedicado"
                    className="w-full sm:w-auto inline-flex h-12 items-center justify-center px-7 rounded-xl font-semibold bg-black/30 border border-white/10 text-zinc-100 hover:bg-white/5 transition-colors"
                  >
                    Ver dedicados
                    <Server className="h-4 w-4 ml-2" aria-hidden="true" />
                  </Link>
                </div>

                <div className="mt-9 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3">
                    <div className="text-sm font-semibold text-zinc-100">Proteção</div>
                    <div className="text-xs text-zinc-400">Cloudflare + Rocket + XDP</div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3">
                    <div className="text-sm font-semibold text-zinc-100">Rede</div>
                    <div className="text-xs text-zinc-400">Rotas otimizadas</div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3">
                    <div className="text-sm font-semibold text-zinc-100">Suporte</div>
                    <div className="text-xs text-zinc-400">Canal oficial</div>
                  </div>
                </div>
              </div>

              <div className="hidden lg:block" />
            </div>
          </div>
        </div>
      </section>

      <section className="relative px-4 pb-20 z-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between gap-6 mb-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-zinc-100">Planos e preços</h2>
              <p className="mt-2 text-zinc-400">
                Valores exibidos conforme os planos configurados no site.
              </p>
            </div>
            <Link
              href="/vps-gamer#plans"
              className="hidden sm:inline-flex h-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 px-5 text-sm font-semibold text-zinc-100 hover:bg-white/10 transition"
            >
              Ver todos
              <ArrowRight className="h-4 w-4 ml-2" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pricing.map((item) => (
              <PriceCardItem key={item.title} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Diferenciais (objetivo) */}
      <section className="relative py-20 px-4 z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-zinc-100">Infra e diferenciais</h2>
            <p className="text-xl text-zinc-400 max-w-3xl mx-auto">
              O foco é consistência, estabilidade e suporte direto para seu projeto rodar liso.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseFeatures.map((feature, index) => (
              <FeatureCard key={index} feature={feature} />
            ))}
          </div>
        </div>
      </section>

      {/* Educação / Base de conhecimento */}
      <section className="relative py-20 px-4 z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-zinc-100">Suporte e recursos</h2>
            <p className="text-xl text-zinc-400 max-w-3xl mx-auto">
              Tudo que você precisa para contratar, acompanhar e manter seu serviço estável.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link
              href="/vps-gamer"
              className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-violet-500/30 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-3 text-violet-300">
                <Bolt className="h-6 w-6" />
                <div className="text-zinc-100 font-semibold">VPS Gamer</div>
              </div>
              <div className="text-sm text-zinc-400 leading-relaxed">
                Planos para projetos e comunidades com foco em estabilidade e baixa latência.
              </div>
            </Link>
            <Link
              href="/dedicado"
              className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-violet-500/30 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-3 text-violet-300">
                <Server className="h-6 w-6" />
                <div className="text-zinc-100 font-semibold">Servidores Dedicados</div>
              </div>
              <div className="text-sm text-zinc-400 leading-relaxed">
                Bare metal para cargas altas, picos e workloads críticos.
              </div>
            </Link>
            <Link
              href="/minecraft"
              className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-violet-500/30 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-3 text-violet-300">
                <Cpu className="h-6 w-6" />
                <div className="text-zinc-100 font-semibold">Minecraft</div>
              </div>
              <div className="text-sm text-zinc-400 leading-relaxed">
                Hospedagem temática com planos otimizados para survival e plugins/mods.
              </div>
            </Link>
            <Link
              href="/games"
              className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-violet-500/30 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-3 text-violet-300">
                <BookOpen className="h-6 w-6" />
                <div className="text-zinc-100 font-semibold">Catálogo de jogos</div>
              </div>
              <div className="text-sm text-zinc-400 leading-relaxed">
                Veja os jogos disponíveis e encontre o plano ideal.
              </div>
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}
