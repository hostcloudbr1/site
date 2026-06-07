import { Cpu, Shield, Zap, Box, Rocket, Globe } from "lucide-react"

const infraFeatures = [
  {
    icon: <Cpu className="w-8 h-8" />,
    title: "Processadores AMD Ryzen 9",
    description: "Utilizamos as últimas gerações de processadores AMD Ryzen 9, garantindo a maior performance por núcleo do mercado para seus servidores.",
    badge: "Alta Performance"
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: "Proteção DDoS 448Tbps",
    description: "Nossa infraestrutura conta com uma camada massiva de mitigação capaz de filtrar até 448 Terabits por segundo de tráfego malicioso.",
    badge: "Segurança Total"
  },
  {
    icon: <Box className="w-8 h-8" />,
    title: "Cache Externo FiveM/RedM",
    description: "Sistema de cache exclusivo e gratuito que otimiza o carregamento de assets, reduzindo drasticamente o tempo de entrada dos jogadores.",
    badge: "Exclusivo"
  },
  {
    icon: <Rocket className="w-8 h-8" />,
    title: "Proteção L7",
    description: "Camada adicional de filtragem para reduzir instabilidade e manter a disponibilidade do seu servidor.",
    badge: "Inovação"
  },
  {
    icon: <Globe className="w-8 h-8" />,
    title: "Infraestrutura no Brasil",
    description: "Datacenters localizados estrategicamente no Brasil para garantir o menor ping e a melhor experiência para o público nacional.",
    badge: "Latência Mínima"
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: "Sistemas em Evolução",
    description: "Estamos constantemente desenvolvendo e trazendo novos sistemas proprietários para facilitar a gestão do seu servidor.",
    badge: "Sempre Atualizado"
  }
]

export function InfrastructureSection() {
  return (
    <section className="relative z-10 py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white">
            Infraestrutura de <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600 bg-clip-text text-transparent">Próxima Geração</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Combinamos o hardware mais potente do mundo com tecnologias proprietárias para oferecer uma experiência de hospedagem inigualável.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {infraFeatures.map((feature, index) => (
            <div 
              key={index}
              className="group p-8 bg-gray-50 dark:bg-[#0d1016] border border-gray-200 dark:border-gray-800/50 rounded-3xl hover:border-purple-500/50 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden"
            >
              <div className="flex justify-between items-start mb-6 relative z-10">
                <div className="p-3 bg-white dark:bg-gray-800/50 rounded-2xl text-purple-600 dark:text-purple-400 shadow-sm group-hover:scale-110 transition-transform duration-300 border border-transparent dark:border-gray-700/50">
                  {feature.icon}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full border border-purple-200/50 dark:border-purple-500/20">
                  {feature.badge}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 relative z-10">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed relative z-10">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
