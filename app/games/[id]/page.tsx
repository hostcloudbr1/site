import { maintenanceConfig } from "@/config/maintenance"
import { MaintenancePage } from "@/components/maintenance-page"
import { getGameById } from "@/config/games"
import Image from "next/image"
import Link from "next/link"
import { Star, Users, Shield, Gamepad2, Heart, Share2, ChevronDown } from "lucide-react"
import type { Metadata } from "next"

interface GamePageProps {
  params: Promise<{
    id: string
  }>
}

export async function generateMetadata({ params }: GamePageProps): Promise<Metadata> {
  const { id } = await params
  const gameData = getGameById(id)

  if (!gameData) return { title: "Jogo não encontrado | HostCloudBR" }

  return {
    title: `Hospedagem de ${gameData.name} | HostCloudBR`,
    description: `Crie seu servidor de ${gameData.name} com foco em estabilidade e baixa latência no Brasil. Planos a partir de R$ ${gameData.price.toFixed(2)}.`,
    keywords: [`hospedagem ${gameData.id}`, `servidor ${gameData.id}`, `host ${gameData.id} brasil`, `vps para ${gameData.id}`],
    openGraph: {
      title: `Melhor Hospedagem de ${gameData.name} no Brasil`,
      description: `Servidores de ${gameData.name} de alta performance com processadores AMD Ryzen 9 7950X.`,
      images: [{ url: gameData.featuredImage || gameData.image }],
    },
  }
}

export default async function GamePage({ params }: GamePageProps) {
  const { id } = await params;
  const gameData = getGameById(id);

  // Schema.org para o Google
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": `Hospedagem de ${gameData?.name}`,
    "image": gameData?.image,
    "description": gameData?.description,
    "brand": {
      "@type": "Brand",
      "name": "HostCloudBR"
    },
    "offers": {
      "@type": "Offer",
      "url": `https://hostcloudbr.com/games/${id}`,
      "priceCurrency": "BRL",
      "price": gameData?.price,
      "availability": "https://schema.org/InStock"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": gameData?.rating,
      "reviewCount": "150"
    }
  };

  // Verifica se está em manutenção
  if (maintenanceConfig.isGamesUnderMaintenance) {
    return (
      <MaintenancePage
        title="Jogo em Breve"
        subtitle={`${id.charAt(0).toUpperCase() + id.slice(1)} estará disponível em breve!`}
        description="Estamos finalizando a configuração deste jogo para oferecer a melhor experiência de hospedagem para você."
        showBackButton={true}
        backUrl="/games"
      />
    )
  }

  if (!gameData) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Jogo não encontrado</h1>
          <Link href="/games" className="text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-500">
            Voltar para jogos
          </Link>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-white dark:bg-[#050505] text-gray-900 dark:text-gray-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Hero Section */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-white dark:via-[#050505]/50 dark:to-[#050505]" />
        <div className="relative container mx-auto px-4 pt-24 pb-16">
          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 mb-8">
            <Link href="/" className="hover:text-gray-900 dark:hover:text-white transition-colors">
              Início
            </Link>
            <span>/</span>
            <Link href="/games" className="hover:text-gray-900 dark:hover:text-white transition-colors">
              Jogos
            </Link>
            <span>/</span>
            <span className="text-gray-900 dark:text-white">{gameData.name}</span>
          </nav>

          {/* Game Header */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Content */}
            <div className="lg:col-span-2">
              {/* Game Title & Info */}
              <div className="mb-8">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-xl overflow-hidden border border-gray-200 dark:border-white/5">
                    <Image
                      src={gameData.logo || gameData.image}
                      alt={`Logo de ${gameData.name}`}
                      width={64}
                      height={64}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h1 className="text-4xl font-bold mb-2">{gameData.name}</h1>
                    <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                      <span>Desenvolvido por {gameData.developer}</span>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span>{gameData.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        <span>{gameData.players} online</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons (Simplified for Server Side) */}
                <div className="flex items-center gap-3">
                  <button className="flex items-center gap-2 px-4 py-2 bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg hover:bg-gray-100 dark:hover:bg-white/10 transition-colors text-gray-700 dark:text-gray-300">
                    <Heart className="w-4 h-4" />
                    <span>Favoritar</span>
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg hover:bg-gray-100 dark:hover:bg-white/10 transition-colors text-gray-700 dark:text-gray-300">
                    <Share2 className="w-4 h-4" />
                    <span>Compartilhar</span>
                  </button>
                </div>
              </div>

              {/* Featured Image */}
              <div className="relative aspect-video rounded-2xl overflow-hidden mb-8 group border border-white/5">
                <Image
                  src={gameData.featuredImage || gameData.image}
                  alt={`Hospedagem de ${gameData.name} com Alta Performance`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <h2 className="text-2xl font-bold mb-2 text-white">Infraestrutura Profissional</h2>
                  <p className="text-gray-200">Processadores AMD Ryzen™ 9 7950X / 9950X</p>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="flex border-b border-gray-200 dark:border-white/10 mb-8">
                <Link
                  href={`/games/${id}`}
                  className="px-6 py-3 border-b-2 border-purple-500 text-purple-600 dark:text-purple-400 font-medium"
                >
                  Visão Geral
                </Link>
                <Link
                  href={`/games/${id}/planos`}
                  className="px-6 py-3 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                >
                  Planos
                </Link>
                <Link
                  href={`/games/${id}/perguntas`}
                  className="px-6 py-3 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                >
                  FAQ
                </Link>
              </div>

              {/* Description */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold mb-4">Sobre a Hospedagem de {gameData.name}</h2>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">{gameData.description}</p>
              </div>

              {/* Features Grid */}
              <div className="mb-12">
                <h3 className="text-2xl font-bold mb-6">Recursos Inclusos</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {gameData.features.map((feature, index) => (
                    <div
                      key={index}
                      className="bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl p-6 hover:bg-gray-100 dark:hover:bg-white/10 transition-all duration-300 group"
                    >
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg shadow-purple-500/20">
                        <Gamepad2 className="w-6 h-6 text-white" />
                      </div>
                      <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">{feature}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Otimizado para máxima estabilidade.</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQ Preview (Static) */}
              <div className="mb-12">
                <h3 className="text-2xl font-bold mb-6">Dúvidas Frequentes</h3>
                <div className="space-y-4">
                  {gameData.faq.slice(0, 3).map((item, index) => (
                    <div key={index} className="bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl p-6">
                      <h4 className="font-bold mb-2 text-gray-900 dark:text-white">{item.question}</h4>
                      <p className="text-gray-700 dark:text-gray-300">{item.answer}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6">
                  <Link
                    href={`/games/${id}/perguntas`}
                    className="text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-500 font-medium flex items-center gap-2"
                  >
                    Ver todas as perguntas <ChevronDown className="w-4 h-4 -rotate-90" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                {/* Pricing Card */}
                <div className="bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl overflow-hidden mb-6 shadow-xl">
                  {/* Price Header */}
                  <div className="p-8 border-b border-gray-200 dark:border-white/10">
                    <div className="text-center mb-4">
                      {gameData.discount && (
                        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-3 shadow-lg">
                          <span>-{gameData.discount}% OFF</span>
                        </div>
                      )}
                      <div className="space-y-1">
                        {gameData.originalPrice && (
                          <div className="text-sm text-gray-500 dark:text-gray-400 line-through">
                            De R$ {gameData.originalPrice.toFixed(2).replace(".", ",")}
                          </div>
                        )}
                        <div className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">
                          R$ {gameData.price.toFixed(2).replace(".", ",")}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">mensais no plano inicial</div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="p-6 space-y-3">
                    <Link
                      href={`/games/${id}/planos`}
                      className="block w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-4 rounded-xl font-bold text-center transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-purple-500/20"
                    >
                      Escolher Plano
                    </Link>
                    {gameData.vpsLink && (
                      <Link
                        href={gameData.vpsLink}
                        className="block w-full bg-white dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 text-gray-900 dark:text-white py-3 rounded-xl font-medium text-center transition-colors border border-gray-200 dark:border-white/10"
                      >
                        VPS Dedicado para {gameData.name}
                      </Link>
                    )}
                  </div>
                </div>

                {/* Technical Specs */}
                <div className="bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-6 shadow-lg">
                  <h4 className="font-bold mb-4 text-gray-900 dark:text-white border-b border-white/10 pb-2">Hardware & Rede</h4>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Processador:</span>
                      <span className="font-bold text-gray-900 dark:text-white">Ryzen 9 7950X</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-600 dark:text-gray-400">RAM Mínima:</span>
                      <span className="font-bold text-gray-900 dark:text-white">{gameData.requirements.ram}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Proteção:</span>
                      <span className="font-bold text-green-500">Proteção L7</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Rede:</span>
                      <span className="font-bold text-gray-900 dark:text-white">10 Gbps</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
