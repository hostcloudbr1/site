import { Check, X } from "lucide-react";

export default function ComparisonTable() {
	return (
		<section className="py-24 px-4 relative overflow-hidden bg-white dark:bg-gray-900">
			<div className="max-w-6xl mx-auto">
				<div className="text-center mb-16">
					<h2 className="text-3xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
						O Padrão <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent font-black">HostCloudBR</span>
					</h2>
					<p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
						Comparamos nossa infraestrutura com a média do mercado. A diferença está no hardware e no suporte.
					</p>
				</div>

				<div className="overflow-x-auto pb-8 custom-scrollbar">
					<div className="min-w-[800px] grid grid-cols-[1.2fr,1.5fr,1.5fr] gap-0">
						{/* Header Row */}
						<div className="p-6"></div>
						<div className="p-10 rounded-t-[3rem] bg-gray-50 dark:bg-purple-900/10 border-t border-x border-gray-200 dark:border-purple-500/20 flex flex-col items-center justify-center relative overflow-hidden">
							<div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-purple-600 to-pink-600"></div>
							<span className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">HostCloudBR</span>
							<span className="text-[10px] font-bold text-purple-500 uppercase tracking-[0.3em] mt-3">Premium Infra</span>
						</div>
						<div className="p-10 rounded-t-[3rem] bg-transparent border-t border-x border-gray-100 dark:border-gray-800 flex flex-col items-center justify-center">
							<span className="text-2xl font-bold text-gray-400 dark:text-gray-600 tracking-tight">Outras Hosts</span>
							<span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-[0.3em] mt-3">Mercado Comum</span>
						</div>

						{/* Comparison Rows */}
						{specifications.map((spec, index) => (
							<div key={index} className="contents group">
								<div className="flex items-center p-6 text-gray-600 dark:text-gray-400 font-semibold border-b border-gray-100 dark:border-gray-800/50 text-sm">
									{spec.label}
								</div>
								<div className="p-6 text-center border-b border-gray-100 dark:border-gray-800/50 bg-gray-50/50 dark:bg-purple-600/[0.03] backdrop-blur-sm flex items-center justify-center font-bold text-gray-900 dark:text-purple-400 text-base">
									{spec.gamer}
								</div>
								<div className="p-6 text-center border-b border-gray-100 dark:border-gray-800/50 bg-transparent flex items-center justify-center text-gray-500 dark:text-gray-600 text-sm">
									{spec.intel}
								</div>
							</div>
						))}

						{/* Features Rows (Checks) */}
						{features.map((feature, index) => (
							<div key={index} className="contents">
								<div className="flex items-center p-6 text-gray-600 dark:text-gray-400 font-semibold border-b border-gray-100 dark:border-gray-800/50 text-sm">
									{feature.name}
								</div>
								<div className={`p-6 flex items-center justify-center border-b border-gray-100 dark:border-gray-800/50 bg-gray-50/50 dark:bg-purple-600/[0.03] ${index === features.length - 1 ? "rounded-b-[3rem] border-b-0" : ""}`}>
									<div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 shadow-[0_0_20px_rgba(34,197,94,0.1)]">
										<Check className="w-5 h-5" strokeWidth={3} />
									</div>
								</div>
								<div className={`p-6 flex items-center justify-center border-b border-gray-100 dark:border-gray-800/50 bg-transparent ${index === features.length - 1 ? "rounded-b-[3rem] border-b-0" : ""}`}>
									<div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800/50 flex items-center justify-center text-gray-400 dark:text-gray-700">
										<X className="w-5 h-5" strokeWidth={2} />
									</div>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}

const specifications = [
	{
		label: "Processadores",
		gamer: "Ryzen 9 7900X / Ryzen 9 9900x",
		intel: "Xeon Antigos / Core i7 v3",
	},
	{
		label: "Memória RAM",
		gamer: "DDR5 High Frequency",
		intel: "DDR3 / DDR4 Standard",
	},
	{
		label: "Armazenamento",
		gamer: "NVMe Gen4",
		intel: "SATA SSD / HDD Comum",
	},
	{
		label: "Suporte Técnico",
		gamer: "WhatsApp Humanizado 24/7",
		intel: "Apenas Ticket (24h+)",
	},
];

const features = [
	{ name: "Proteção DDoS em camadas" },
	{ name: "Painel de controle" },
	{ name: "Rede Premium 10Gbps" },
];
