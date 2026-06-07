"use client"

import Link from "next/link"
import { ChevronDown } from "lucide-react"
import { maintenanceConfig } from "@/config/maintenance"
import { MaintenancePage } from "@/components/maintenance-page"
import { getGameById } from "@/config/games"
import { use } from "react"

interface PerguntasPageProps {
  params: Promise<{
    id: string
  }>
}

export default function PerguntasPage({ params }: PerguntasPageProps) {
  const { id } = use(params);
  const gameData = getGameById(id);

  // Verifica se está em manutenção
  if (maintenanceConfig.isGamesUnderMaintenance) {
    return (
      <MaintenancePage
        title="FAQ em Breve"
        subtitle={`Perguntas frequentes sobre ${id.charAt(0).toUpperCase() + id.slice(1)}`}
        description="Estamos compilando as principais dúvidas e respostas sobre este jogo para ajudar você da melhor forma possível."
        showBackButton={true}
        backUrl="/games"
      />
    )
  }

  if (!gameData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Jogo não encontrado</h1>
          <Link href="/games" className="text-purple-600 hover:underline">
            Voltar para jogos
          </Link>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-white dark:bg-[#050505] text-gray-900 dark:text-white">
      <div className="container mx-auto px-4 pt-32 pb-20">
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
          <Link href={`/games/${id}`} className="hover:text-gray-900 dark:hover:text-white transition-colors">
            {gameData.name}
          </Link>
          <span>/</span>
          <span className="text-gray-900 dark:text-white">Perguntas Frequentes</span>
        </nav>

        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600">
            Perguntas Frequentes
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Tire todas as suas dúvidas sobre a hospedagem de {gameData.name} na HostCloudBR.
          </p>
        </div>

        {/* Navegação de Abas */}
        <div className="flex justify-center border-b border-gray-200 dark:border-white/10 mb-12">
          <Link href={`/games/${id}`} className="px-8 py-4 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
            Visão Geral
          </Link>
          <Link href={`/games/${id}/planos`} className="px-8 py-4 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
            Planos
          </Link>
          <Link
            href={`/games/${id}/perguntas`}
            className="px-8 py-4 text-purple-600 dark:text-purple-400 border-b-2 border-purple-600 font-medium"
          >
            FAQ
          </Link>
        </div>

        {/* FAQ List */}
        <div className="max-w-3xl mx-auto">
          <div className="space-y-4">
            {gameData.faq.length > 0 ? (
              gameData.faq.map((item, index) => (
                <div key={index} className="bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl overflow-hidden">
                  <div className="p-6">
                    <h3 className="text-lg font-bold mb-3 text-gray-900 dark:text-white">{item.question}</h3>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{item.answer}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 text-gray-500">
                Nenhuma pergunta frequente cadastrada para este jogo ainda.
              </div>
            )}
          </div>

          {/* CTA de Suporte */}
          <div className="mt-16 bg-gradient-to-br from-purple-600/10 to-pink-600/10 border border-purple-500/20 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Ainda tem dúvidas?</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Nossa equipe técnica está pronta para ajudar você com qualquer questão sobre {gameData.name}.
            </p>
            <Link 
              href="/fivem"
              className="inline-flex items-center justify-center px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold rounded-xl transition-all hover:scale-105"
            >
              Ver opções de hospedagem
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
