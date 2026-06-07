"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { minecraftPlans, popularModpacks, supportedVersions } from "./plans"
import {
  Users,
  Database,
  Cpu,
  HardDrive,
  Check,
  ArrowRight,
  Crown,
  Star,
  ChevronDown,
  ChevronUp,
  Shield,
  Zap,
  Headphones,
  Wrench,
  Rocket,
  Server,
  Globe,
  Lock,
  Gauge,
  Package,
  RefreshCw,
} from "lucide-react"

export default function MinecraftPage() {
  const [expandedPlan, setExpandedPlan] = useState<string | null>(null)

  const togglePlan = (planId: string) => {
    setExpandedPlan(expandedPlan === planId ? null : planId)
  }

  const filteredPlans = minecraftPlans.filter((plan) => plan.edition === "java")

  return (
    <div className="min-h-screen bg-[#05020a] text-zinc-100">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(34,197,94,0.22),transparent_55%),radial-gradient(circle_at_80%_20%,rgba(168,85,247,0.16),transparent_60%)]" />
        <div className="absolute inset-0 opacity-40 bg-[linear-gradient(rgba(34,197,94,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.12)_1px,transparent_1px)] bg-[size:28px_28px]" />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-[linear-gradient(180deg,transparent,rgba(0,0,0,0.85))]" />

        <div className="container mx-auto max-w-7xl relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 bg-black/40 border border-white/10 px-4 py-2 rounded-xl">
                <Zap className="w-4 h-4 text-emerald-300" />
                <span className="text-zinc-200 text-sm font-semibold">Java Edition • NVMe • Baixa latência</span>
              </div>

              <h1 className="text-5xl md:text-6xl font-bold leading-tight text-balance">
                <span className="text-white">Servidor Minecraft</span>
                <br />
                <span className="bg-gradient-to-r from-emerald-300 via-lime-300 to-emerald-200 bg-clip-text text-transparent drop-shadow-[0_2px_0_rgba(0,0,0,0.9)]">
                  com vibe de survival
                </span>
              </h1>

              <p className="text-xl text-zinc-300 leading-relaxed text-pretty">
                Suba seu mundo com desempenho consistente, instalador de versões e recursos prontos para mods, plugins e
                comunidades.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  className="inline-flex items-center justify-center h-12 px-6 rounded-xl bg-gradient-to-r from-emerald-500 to-lime-500 text-black font-extrabold shadow-lg shadow-emerald-900/20 transition hover:opacity-90"
                  onClick={() => document.getElementById("plans")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Ver planos
                  <ArrowRight className="w-5 h-5 ml-2" />
                </button>
                <button
                  className="inline-flex items-center justify-center h-12 px-6 rounded-xl bg-white/5 border border-white/10 text-zinc-100 font-semibold transition hover:bg-white/10"
                  onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Ver recursos
                </button>
              </div>
            </motion.div>

            {/* Right Content - Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative flex justify-center lg:justify-end"
            >
              <div className="relative w-[420px] max-w-full aspect-square bg-black/35 border border-white/10 rounded-2xl flex items-center justify-center shadow-xl overflow-hidden">
                <div className="absolute inset-0 opacity-60 bg-[radial-gradient(circle_at_30%_30%,rgba(34,197,94,0.18),transparent_60%)]" />
                <div className="absolute inset-0 opacity-30 bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:20px_20px]" />
                <Image
                  src="/images/minecraft/2.png"
                  alt="Minecraft Server"
                  width={520}
                  height={520}
                  className="relative object-contain p-10 drop-shadow-[0_24px_40px_rgba(0,0,0,0.55)]"
                  style={{ imageRendering: "pixelated" }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 border-y border-white/10 bg-[#05020a]">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Server, value: "99.9%", label: "Uptime garantido" },
              { icon: Gauge, value: "<5ms", label: "Latência média" },
              { icon: Globe, value: "24/7", label: "Suporte ativo" },
              { icon: Lock, value: "100%", label: "Proteção DDoS" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-white/5 border border-white/10 rounded-xl mb-4">
                  <stat.icon className="w-7 h-7 text-emerald-300" />
                </div>
                <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-sm text-zinc-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Automatic Features Section */}
      <section className="py-20 px-4 bg-[#05020a]">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-balance">
              Painel <span className="text-emerald-300">de jogador</span>
            </h2>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto text-pretty">
              Instale versões, modpacks e plugins com poucos cliques. Atualize sem dor de cabeça.
            </p>
          </motion.div>

          <div className="space-y-16">
            {/* Mod Installer - Left */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            >
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-xl">
                  <Package className="w-4 h-4 text-emerald-300" />
                  <span className="text-zinc-200 text-sm font-semibold">Instalador de versões</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-white text-balance">
                  Modpacks, Paper, Forge e Fabric
                </h3>
                <p className="text-lg text-zinc-400 leading-relaxed text-pretty">
                  Suba seu servidor com a versão certa para o seu modo de jogo. Sem ficar quebrando config na mão.
                </p>
                <ul className="space-y-3">
                  {[
                    "Suporte para todas as versões populares",
                    "Instalação com um clique",
                    "Configuração automática otimizada",
                    "Compatibilidade garantida",
                  ].map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-emerald-500/15 border border-emerald-500/25 rounded-lg flex items-center justify-center">
                        <Check className="w-4 h-4 text-emerald-300" />
                      </div>
                      <span className="text-zinc-200">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black/30">
                  <Image
                    src="/images/minecraft/2.png"
                    alt="Instalador de Mods Automático"
                    width={800}
                    height={600}
                    className="w-full h-auto"
                    style={{ imageRendering: "pixelated" }}
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-emerald-500 rounded-full blur-3xl opacity-20"></div>
              </div>
            </motion.div>

            {/* Version Changer - Right (offset down) */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center lg:mt-20"
            >
              <div className="relative order-2 lg:order-1">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black/30">
                  <Image
                    src="/images/minecraft/1.png"
                    alt="Mudança Automática de Versão"
                    width={800}
                    height={600}
                    className="w-full h-auto"
                    style={{ imageRendering: "pixelated" }}
                  />
                </div>
                <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-emerald-500 rounded-full blur-3xl opacity-20"></div>
              </div>
              <div className="space-y-6 order-1 lg:order-2">
                <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-xl">
                  <RefreshCw className="w-4 h-4 text-emerald-300" />
                  <span className="text-zinc-200 text-sm font-semibold">Troca rápida</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-white text-balance">
                  Troque de versão sem perder o mundo
                </h3>
                <p className="text-lg text-zinc-400 leading-relaxed text-pretty">
                  Atualize, teste e volte atrás quando precisar. A ideia é você focar na gameplay, não em manutenção.
                </p>
                <ul className="space-y-3">
                  {[
                    "Acesso a milhares de modpacks",
                    "Atualização sem downtime",
                    "Backup automático antes de trocar",
                    "Rollback com um clique",
                  ].map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-emerald-500/15 border border-emerald-500/25 rounded-lg flex items-center justify-center">
                        <Check className="w-4 h-4 text-emerald-300" />
                      </div>
                      <span className="text-zinc-200">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-[#05020a]">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-balance">
              Versões e <span className="text-emerald-300">modpacks</span>
            </h2>
            <p className="text-xl text-zinc-400 max-w-3xl mx-auto text-pretty">
              Monte seu servidor do seu jeito: survival vanilla, Paper otimizado, Forge/Fabric com mods ou stacks híbridas.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div className="bg-black/35 border border-white/10 rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute inset-0 opacity-35 bg-[linear-gradient(rgba(34,197,94,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.14)_1px,transparent_1px)] bg-[size:22px_22px]" />
              <div className="relative space-y-4">
                <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-xl">
                  <Zap className="w-4 h-4 text-emerald-300" />
                  <span className="text-zinc-200 text-sm font-semibold">Stacks prontas pra jogar</span>
                </div>
                <h3 className="text-3xl font-extrabold text-white text-balance drop-shadow-[0_2px_0_rgba(0,0,0,0.85)]">
                  Interface estilo Minecraft: direto, rápido e sem dor de cabeça
                </h3>
                <p className="text-zinc-300 leading-relaxed text-pretty">
                  Instalação em poucos cliques, com foco em estabilidade e desempenho. Perfeito pra survival, facções,
                  skyblock e servidores com modpack.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {["Survival", "Skyblock", "Facções", "Modpack", "Prison", "Minigames"].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-emerald-200 text-sm font-semibold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {supportedVersions.map((v, index) => (
                <motion.div
                  key={v.name}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.04 }}
                  className="group"
                >
                  <div className="h-full bg-white/5 border border-white/10 hover:border-emerald-400/40 hover:bg-white/10 transition-all rounded-2xl p-5 relative overflow-hidden">
                    <div className="absolute inset-0 opacity-25 bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:18px_18px]" />
                    <div className="relative">
                      <div className="text-2xl mb-3 drop-shadow-[0_2px_0_rgba(0,0,0,0.85)]">{v.icon}</div>
                      <div className="text-white font-extrabold">{v.name}</div>
                      <div className="text-sm text-zinc-400 mt-1">{v.description}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-10 bg-black/35 border border-white/10 rounded-2xl p-8">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div>
                <h3 className="text-2xl font-extrabold text-white">Modpacks populares</h3>
                <p className="text-zinc-400 mt-1">Ideias rápidas pra você começar a jogar com a galera.</p>
              </div>
              <button
                className="inline-flex items-center justify-center h-11 px-5 rounded-xl bg-white/5 border border-white/10 text-zinc-100 font-semibold transition hover:bg-white/10"
                onClick={() => document.getElementById("plans")?.scrollIntoView({ behavior: "smooth" })}
              >
                Ver planos
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {popularModpacks.map((p, index) => (
                <motion.div
                  key={p.name}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                  className="group"
                >
                  <div className="h-full bg-white/5 border border-white/10 hover:border-lime-300/40 hover:bg-white/10 transition-all rounded-2xl p-5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="text-white font-extrabold">{p.name}</div>
                      <div className="text-xs font-bold px-2.5 py-1 rounded-lg bg-lime-500/15 border border-lime-500/25 text-lime-200">
                        {p.players} players
                      </div>
                    </div>
                    <div className="text-sm text-zinc-400 mt-2">{p.description}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section className="py-20 px-4 bg-[#05020a]" id="plans">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-balance">
              Escolha seu <span className="text-emerald-300">kit inicial</span>
            </h2>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto text-pretty">
              Planos para survival, skyblock e servidores com plugins/mods.
            </p>
          </motion.div>

          {/* Plans Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-6">
            {filteredPlans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div
                  className={`relative bg-black/35 border transition-all duration-300 hover:shadow-xl rounded-2xl overflow-visible h-full ${
                    plan.isPopular
                      ? "border-emerald-400/50 shadow-lg shadow-emerald-900/20"
                      : plan.isRecommended
                        ? "border-lime-300/45 shadow-lg shadow-lime-900/20"
                        : "border-white/10 hover:border-emerald-400/40"
                  }`}
                >
                  {plan.isPopular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-emerald-500 text-black px-4 py-1.5 rounded-full text-sm font-black inline-flex items-center shadow-md z-10 whitespace-nowrap">
                      <Crown className="w-3.5 h-3.5 mr-1.5" />
                      Mais Popular
                    </div>
                  )}
                  {plan.isRecommended && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-lime-400 text-black px-4 py-1.5 rounded-full text-sm font-black inline-flex items-center shadow-md z-10 whitespace-nowrap">
                      <Star className="w-3.5 h-3.5 mr-1.5" />
                      Recomendado
                    </div>
                  )}

                  <div className="p-8">
                    {/* Plan Header */}
                    <div className="text-center mb-8">
                      <h3 className="text-2xl font-extrabold text-white mb-4">{plan.name}</h3>
                      <div className="space-y-2">
                        <div className="flex items-center justify-center gap-3">
                          <span className="text-4xl font-extrabold text-emerald-300">R$ {plan.price.toFixed(2)}</span>
                          {plan.originalPrice && (
                            <span className="text-lg text-zinc-500 line-through">
                              R$ {plan.originalPrice.toFixed(2)}
                            </span>
                          )}
                        </div>
                        {plan.discount && (
                          <div className="inline-block bg-emerald-500 text-black px-3 py-1 rounded-full text-sm font-black">
                            {plan.discount}% OFF
                          </div>
                        )}
                        <p className="text-sm text-zinc-400">/mês</p>
                      </div>
                    </div>

                    {/* Specs Grid */}
                    <div className="grid grid-cols-2 gap-3 mb-6">
                      <div className="bg-white/5 border border-white/10 rounded-xl p-3 text-center">
                        <Users className="w-5 h-5 text-emerald-300 mx-auto mb-1" />
                        <p className="text-xs text-zinc-400">Jogadores</p>
                        <p className="text-sm font-bold text-white">{plan.players}</p>
                      </div>
                      <div className="bg-white/5 border border-white/10 rounded-xl p-3 text-center">
                        <Database className="w-5 h-5 text-emerald-300 mx-auto mb-1" />
                        <p className="text-xs text-zinc-400">RAM</p>
                        <p className="text-sm font-bold text-white">{plan.ram}</p>
                      </div>
                      <div className="bg-white/5 border border-white/10 rounded-xl p-3 text-center">
                        <Cpu className="w-5 h-5 text-emerald-300 mx-auto mb-1" />
                        <p className="text-xs text-zinc-400">CPU</p>
                        <p className="text-sm font-bold text-white">{plan.cpu}</p>
                      </div>
                      <div className="bg-white/5 border border-white/10 rounded-xl p-3 text-center">
                        <HardDrive className="w-5 h-5 text-emerald-300 mx-auto mb-1" />
                        <p className="text-xs text-zinc-400">NVMe</p>
                        <p className="text-sm font-bold text-white">{plan.storage}</p>
                      </div>
                    </div>

                    {/* Features List */}
                    <div className="space-y-3 mb-6">
                      {plan.features
                        .slice(0, expandedPlan === plan.id ? plan.features.length : 4)
                        .map((feature, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-sm">
                            <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                            <span className="text-zinc-200">{feature}</span>
                          </div>
                        ))}
                    </div>

                    {plan.features.length > 4 && (
                      <button
                        onClick={() => togglePlan(plan.id)}
                        className="w-full text-emerald-300 hover:bg-white/5 border border-white/10 px-4 py-2 rounded-xl transition-all duration-300 text-sm font-semibold flex items-center justify-center mb-4"
                      >
                        {expandedPlan === plan.id ? (
                          <>
                            Ver menos <ChevronUp className="w-4 h-4 ml-1" />
                          </>
                        ) : (
                          <>
                            Ver todos os recursos <ChevronDown className="w-4 h-4 ml-1" />
                          </>
                        )}
                      </button>
                    )}

                    {/* CTA Button */}
                    <button
                      className="w-full bg-gradient-to-r from-emerald-500 to-lime-500 text-black px-6 py-4 rounded-xl font-extrabold transition-all duration-300 flex items-center justify-center shadow-md shadow-emerald-900/20 hover:opacity-90"
                      onClick={() => window.open(plan.paymentLink, "_blank")}
                    >
                      Criar servidor
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-[#05020a]" id="features">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-balance">
              Recursos <span className="text-emerald-300">do servidor</span>
            </h2>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto text-pretty">
              Feito para survival, facções, skyblock e servidores com modpack.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Rocket,
                title: "AMD Ryzen 9 7900x",
                description: "Processadores de última geração com 12 núcleos e 24 threads para performance máxima",
              },
              {
                icon: Shield,
                title: "Proteção Anti-DDoS",
                description: "Proteção ilimitada contra ataques DDoS incluída em todos os planos",
              },
              {
                icon: Database,
                title: "Backup Automático",
                description: "Backups diários automáticos para garantir a segurança dos seus mundos",
              },
              {
                icon: Zap,
                title: "Instalação Instantânea",
                description: "Modpacks e plugins instalados com apenas um clique através do painel",
              },
              {
                icon: Headphones,
                title: "Suporte 24/7",
                description: "Equipe especializada disponível 24 horas por dia, 7 dias por semana",
              },
              {
                icon: Wrench,
                title: "Painel Avançado",
                description: "Controle total do seu servidor através do nosso painel intuitivo",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-white/5 border border-white/10 hover:border-emerald-400/40 hover:shadow-lg transition-all duration-300 h-full rounded-2xl p-8">
                  <div className="mb-6">
                    <div className="inline-flex items-center justify-center w-14 h-14 bg-emerald-500/15 border border-emerald-500/25 rounded-2xl">
                      <feature.icon className="w-7 h-7 text-emerald-300" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-zinc-400 leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-[#05020a]">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-emerald-500 to-lime-500 rounded-3xl p-12 md:p-16 text-center shadow-xl shadow-emerald-900/20"
          >
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-black text-black text-balance">
                Pronto pra começar a buildar?
              </h2>
              <p className="text-xl text-black/80 max-w-2xl mx-auto text-pretty font-semibold">
                Crie seu servidor agora e leve seus mundos com você.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                <button
                  className="inline-flex items-center justify-center h-12 px-6 rounded-xl bg-black text-white font-extrabold shadow-lg transition hover:opacity-90"
                  onClick={() => document.getElementById("plans")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Escolher plano
                  <ArrowRight className="w-5 h-5 ml-2" />
                </button>
                <button
                  className="inline-flex items-center justify-center h-12 px-6 rounded-xl bg-black/10 border border-black/15 text-black font-bold transition hover:bg-black/15"
                  onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Ver recursos
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
