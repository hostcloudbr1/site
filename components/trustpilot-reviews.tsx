import { Star } from "lucide-react"
import Link from "next/link"

const reviews = [
  {
    id: 1,
    name: "Albion Play",
    date: "8 de fev. de 2026",
    rating: 5,
    text: "Super recomendo , suporte rapido humanizado e me atendeu da melhor maneira , inclusive abriu minha mente a respeito do que seria melhor para atender minha necessidade. Estavel e agil , top recomendo bastante to gostando de toda a experiencia que estou tendo .",
  },
  {
    id: 2,
    name: "Leonardo Maia",
    date: "2 de fev. de 2026",
    rating: 5,
    text: " Peguei a HostCloudBR pra hospedar servidor e, no geral, a experiência foi bem sólida. A estrutura segura bem a bronca no dia a dia, e a estabilidade me surpreendeu de forma positiva. Não é “milagre de performance”, mas é uma host que entrega o que promete na maior parte do tempo.",
  },
  {
    id: 3,
    name: "Victor Moura",
    date: "9 de jan. de 2026",
    rating: 5,
    text: "Sou um Dev iniciante no ramo e mesmo com a inexperiencia a HostCloudBR conseguiu me prover um bom suporte e atendimento rapido! Tive dificuldades que foram esclarecidas em minutos pela staff, loja muito boa e dedicada em seu trabalho.",
  },
  {
    id: 4,
    name: "Razor",
    date: "02 Jan 2026",
    rating: 4,
    text: "tranquilo , calmo , organizado aparentemente resolveu um problema recorrente e sem contar no suporte full time.... diferenciados.",
  },
  {
    id: 5,
    name: "Jose Willer",
    date: "3 de set. de 2025",
    rating: 5,
    text: "O atendimento dos caras foi super rápido, atenciosos para um caramba, solucionaram o problema e a atenção e o cuidado ao falar com o cliente foi de excelencia.",
  },
  {
    id: 6,
    name: "João Victor",
    date: "6 de jul. de 2025",
    rating: 5,
    text: "Muito boa, rápida e estável! Uso e recomendo com toda certeza do mundo, melhor custo-benefício do mercado, fora o suporte nota 10.",
  },
]

export function TrustpilotReviews() {
  return (
    <section className="relative z-20 py-20 bg-gray-50/50 dark:bg-gray-900/50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
          <div className="text-left">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
              O que nossos clientes dizem
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Confira as avaliações reais de quem já utiliza a HostCloudBR
            </p>
          </div>

          <Link
            href="https://hostcloudbr.com"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-4 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 transition-all shadow-sm hover:shadow-md"
          >
            <div className="flex items-center gap-1">
              <div className="bg-[#00b67a] p-1 rounded-sm">
                <Star className="w-4 h-4 text-white fill-white" />
              </div>
              <span className="font-bold text-gray-900 dark:text-white ml-1">Trustpilot</span>
            </div>
            <div className="flex flex-col items-start">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="bg-[#00b67a] w-5 h-5 flex items-center justify-center">
                    <Star className="w-3 h-3 text-white fill-white" />
                  </div>
                ))}
              </div>
              <span className="text-xs text-gray-500 dark:text-gray-400 mt-1 group-hover:text-gray-700 dark:group-hover:text-white transition-colors">
                Avaliado como <strong>Excelente</strong>
              </span>
            </div>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="p-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm hover:border-purple-500/50 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className={`p-1 ${i <= review.rating ? "bg-[#00b67a]" : "bg-gray-200"}`}>
                      <Star className="w-3 h-3 text-white fill-current" />
                    </div>
                  ))}
                </div>
                <span className="text-xs text-gray-500">{review.date}</span>
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-6 text-sm italic italic-leading-relaxed">
                "{review.text}"
              </p>
              <div className="flex items-center gap-3 mt-auto">
                <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 font-bold">
                  {review.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{review.name}</h4>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-green-500 rounded-full flex items-center justify-center">
                      <svg className="w-2 h-2 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">Cliente Verificado</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center justify-center gap-1">
            Avaliado como <span className="font-bold text-[#00b67a]">Excelente</span> com 5 estrelas no Trustpilot
          </p>
        </div>
      </div>
    </section>
  )
}
