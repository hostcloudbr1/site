import { ArrowUpFromDot, Cpu, HardDrive, Info, MemoryStick, Network, Shield, Star } from "lucide-react"
import Link from "next/link"
import type { Metadata } from "next"
import { dedicatedPlans } from "./plans"

export const metadata: Metadata = {
  title: "Servidores Dedicados (Bare Metal) no Brasil | HostCloudBR",
  description:
    "Bare metal com recursos 100% dedicados para workloads críticos, games e projetos de alta demanda. Processadores AMD Ryzen e Intel Core com foco em desempenho e estabilidade.",
  keywords: ["servidor dedicado brasil", "servidor dedicado ryzen", "aluguel de servidor dedicado", "bare metal brasil", "servidor dedicado ddos"],
}

export default function Dedicados() {
  const prices = dedicatedPlans.map((p) => p.price).filter((p) => Number.isFinite(p))
  const lowPrice = prices.length ? Math.min(...prices) : undefined
  const highPrice = prices.length ? Math.max(...prices) : undefined

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Servidores Dedicados HostCloudBR",
    description: "Hardware dedicado com foco em desempenho, estabilidade e proteção em camadas.",
    brand: { "@type": "Brand", name: "HostCloudBR" },
    offers:
      lowPrice !== undefined && highPrice !== undefined
        ? {
            "@type": "AggregateOffer",
            lowPrice: lowPrice.toFixed(2),
            highPrice: highPrice.toFixed(2),
            priceCurrency: "BRL",
          }
        : undefined,
  }

  const featuredPlan = dedicatedPlans.find((p) => p.popular) ?? dedicatedPlans[0]

  return (
    <div className="min-h-screen bg-[#05020a] text-zinc-100 overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(139,92,246,0.22),transparent_55%),radial-gradient(circle_at_80%_25%,rgba(56,189,248,0.16),transparent_60%)]" />
        <div className="absolute inset-0 opacity-35 bg-[linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:26px_26px]" />
        <div className="absolute inset-0 opacity-25 bg-[repeating-linear-gradient(135deg,rgba(139,92,246,0.18)_0,rgba(139,92,246,0.18)_1px,transparent_1px,transparent_12px)]" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(180deg,transparent,rgba(0,0,0,0.85))]" />
      </div>

      <section className="relative pt-32 pb-16 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-black/40 border border-white/10 px-4 py-2 rounded-xl">
                <Network className="w-4 h-4 text-sky-300" />
                <span className="text-zinc-200 text-sm font-semibold">Bare Metal • Recursos 100% dedicados</span>
              </div>

              <h1 className="text-5xl md:text-6xl font-black leading-tight text-balance">
                Servidores{" "}
                <span className="bg-gradient-to-r from-violet-300 via-indigo-300 to-sky-300 bg-clip-text text-transparent">
                  Dedicados
                </span>
                <br />
                para projetos que não podem falhar
              </h1>

              <p className="text-xl text-zinc-300 leading-relaxed text-pretty">
                Ideal para aplicações enterprise, bancos de dados, game backends, virtualização e workloads com uso
                contínuo. Você escolhe o perfil de CPU, a gente entrega estabilidade.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="#planos"
                  className="inline-flex items-center justify-center h-12 px-6 rounded-xl bg-white text-black font-extrabold transition hover:opacity-90"
                >
                  Ver disponibilidade
                  <ArrowUpFromDot className="w-5 h-5 ml-2" />
                </Link>
                <Link
                  href="#planos"
                  className="inline-flex items-center justify-center h-12 px-6 rounded-xl bg-white/5 border border-white/10 text-zinc-100 font-semibold transition hover:bg-white/10"
                >
                  Ver perfis
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {[
                  { label: "CPU exclusiva", value: "Sem oversell", icon: Cpu },
                  { label: "Acesso remoto", value: "IPMI / KVM", icon: Info },
                  { label: "Tráfego estável", value: "Rotas otimizadas", icon: Network },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="bg-black/35 border border-white/10 rounded-2xl px-5 py-4 flex items-center gap-3"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-violet-300" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-zinc-100">{item.label}</div>
                      <div className="text-xs text-zinc-400">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              {featuredPlan ? (
                <div className="bg-black/35 border border-white/10 rounded-3xl p-8 shadow-xl shadow-black/30">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-xs uppercase tracking-[0.35em] text-zinc-500">Destaque</div>
                      <div className="text-2xl md:text-3xl font-extrabold text-white mt-2">{featuredPlan.name}</div>
                      <div className="text-zinc-400 mt-2">{featuredPlan.freq}</div>
                    </div>
                    {featuredPlan.popular && (
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-violet-500/15 border border-violet-500/25 text-violet-200 text-sm font-bold">
                        <Star className="w-4 h-4" />
                        Recomendado
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3 mt-6">
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                      <div className="flex items-center gap-2 text-zinc-300 text-sm font-semibold">
                        <Cpu className="w-4 h-4 text-sky-300" />
                        CPU
                      </div>
                      <div className="text-white font-extrabold mt-2">
                        {featuredPlan.cores}C / {featuredPlan.threads}T
                      </div>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                      <div className="flex items-center gap-2 text-zinc-300 text-sm font-semibold">
                        <MemoryStick className="w-4 h-4 text-sky-300" />
                        Memória
                      </div>
                      <div className="text-white font-extrabold mt-2">{featuredPlan.ram}</div>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                      <div className="flex items-center gap-2 text-zinc-300 text-sm font-semibold">
                        <HardDrive className="w-4 h-4 text-sky-300" />
                        Armazenamento
                      </div>
                      <div className="text-white font-extrabold mt-2">{featuredPlan.ssd}</div>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                      <div className="flex items-center gap-2 text-zinc-300 text-sm font-semibold">
                        <Shield className="w-4 h-4 text-sky-300" />
                        Proteção
                      </div>
                      <div className="text-white font-extrabold mt-2">Em camadas</div>
                    </div>
                  </div>

                  <div className="mt-7 flex items-end justify-between gap-4">
                    <div>
                      <div className="text-zinc-400 text-sm">A partir de</div>
                      <div className="text-3xl font-black text-white">
                        R$ {featuredPlan.price.toFixed(2)}
                        <span className="text-zinc-400 text-base font-semibold">/mês</span>
                      </div>
                    </div>
                    <Link
                      href="#planos"
                      className="inline-flex items-center justify-center h-12 px-6 rounded-xl bg-white text-black font-extrabold transition hover:opacity-90"
                    >
                      Solicitar
                      <ArrowUpFromDot className="w-5 h-5 ml-2" />
                    </Link>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-10 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Network,
                title: "Rede pronta para produção",
                description: "Rotas estáveis e foco em baixa latência para aplicações e serviços sensíveis.",
              },
              {
                icon: Shield,
                title: "Proteção e isolamento",
                description: "Defesa em camadas e recursos dedicados para reduzir risco de interferência.",
              },
              {
                icon: Info,
                title: "Controle e flexibilidade",
                description: "Acesso remoto e suporte a instalação de sistema operacional conforme necessidade.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-black/35 border border-white/10 rounded-3xl p-7 hover:border-violet-400/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <item.icon className="w-6 h-6 text-violet-300" />
                </div>
                <div className="mt-5 text-white font-extrabold text-xl">{item.title}</div>
                <div className="mt-2 text-zinc-400 leading-relaxed">{item.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20 px-4" id="planos">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black text-white text-balance">
              Escolha um <span className="text-violet-300">perfil de hardware</span>
            </h2>
            <p className="text-lg text-zinc-400 mt-4 max-w-3xl mx-auto text-pretty">
              Opções com AMD e Intel. Se você precisa de algo fora da lista, dá pra montar sob demanda.
            </p>
          </div>

          <div className="space-y-6">
            {dedicatedPlans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-3xl border bg-black/35 p-8 transition-colors ${
                  plan.popular ? "border-violet-500/35" : "border-white/10 hover:border-violet-400/25"
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center gap-8">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 flex-wrap">
                      <div className="text-2xl font-extrabold text-white">{plan.name}</div>
                      <div
                        className={`px-3 py-1 rounded-xl text-xs font-bold border ${
                          plan.processor === "AMD"
                            ? "bg-emerald-500/10 border-emerald-500/25 text-emerald-200"
                            : "bg-sky-500/10 border-sky-500/25 text-sky-200"
                        }`}
                      >
                        {plan.processor}
                      </div>
                      {plan.popular && (
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-violet-500/15 border border-violet-500/25 text-violet-200 text-xs font-bold">
                          <Star className="w-4 h-4" />
                          Recomendado
                        </div>
                      )}
                    </div>
                    <div className="text-zinc-400 mt-2">{plan.freq}</div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1">
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                      <div className="flex items-center gap-2 text-zinc-300 text-sm font-semibold">
                        <Cpu className="w-4 h-4 text-violet-300" />
                        CPU
                      </div>
                      <div className="text-white font-extrabold mt-2">
                        {plan.cores}C / {plan.threads}T
                      </div>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                      <div className="flex items-center gap-2 text-zinc-300 text-sm font-semibold">
                        <MemoryStick className="w-4 h-4 text-violet-300" />
                        RAM
                      </div>
                      <div className="text-white font-extrabold mt-2">{plan.ram}</div>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                      <div className="flex items-center gap-2 text-zinc-300 text-sm font-semibold">
                        <HardDrive className="w-4 h-4 text-violet-300" />
                        NVMe
                      </div>
                      <div className="text-white font-extrabold mt-2">{plan.ssd}</div>
                    </div>
                  </div>

                  <div className="flex flex-col items-start lg:items-end gap-3">
                    <div className="text-3xl font-black text-white">
                      R$ {plan.price.toFixed(2)}
                      <span className="text-zinc-400 text-base font-semibold">/mês</span>
                    </div>
                    <Link
                      href="#planos"
                      className="inline-flex items-center justify-center h-11 px-5 rounded-xl bg-white text-black font-extrabold transition hover:opacity-90 w-full lg:w-auto"
                    >
                      Solicitar
                      <ArrowUpFromDot className="w-5 h-5 ml-2" />
                    </Link>
                  </div>
                </div>

                <div className="mt-7 pt-6 border-t border-white/10">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      { icon: Shield, label: "Proteção em camadas" },
                      { icon: Network, label: "Rede otimizada para baixa latência" },
                      { icon: Info, label: "Instalação de SO sob necessidade" },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="bg-white/5 border border-white/10 rounded-2xl px-4 py-3 flex items-center gap-3"
                      >
                        <div className="w-9 h-9 rounded-xl bg-black/30 border border-white/10 flex items-center justify-center">
                          <item.icon className="w-4 h-4 text-sky-300" />
                        </div>
                        <div className="text-sm font-semibold text-zinc-200">{item.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative pb-24 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-white">Perguntas frequentes</h2>
            <p className="text-zinc-400 mt-3">Respostas rápidas antes de contratar.</p>
          </div>

          <div className="grid gap-4">
            {[
              {
                q: "Qual o prazo de entrega?",
                a: "A entrega depende de disponibilidade. A equipe confirma o prazo no atendimento antes do fechamento.",
              },
              {
                q: "Posso escolher o sistema operacional?",
                a: "Sim. Você pode optar por Linux/Windows ou enviar uma ISO personalizada, conforme a política do serviço.",
              },
              {
                q: "Dá para montar uma configuração sob demanda?",
                a: "Sim. Se precisar de mais RAM, NVMe ou outra linha de CPU, a gente avalia viabilidade e disponibilidade.",
              },
            ].map((item) => (
              <div key={item.q} className="p-7 bg-black/35 border border-white/10 rounded-3xl">
                <div className="font-extrabold text-white">{item.q}</div>
                <div className="text-zinc-400 mt-2 leading-relaxed">{item.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
