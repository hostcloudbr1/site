export interface Plan {
	name: string;
	price: string;
	link: string | null;
	description: {
		ram: string;
		ssd: string;
		cores: string;
		attrs: string[];
	};
}

export const plans: Plan[] = [
	{
		name: "VPS GAMER - 2GB",
		price: "60,00",
		link: "https://hostcloudbr.com",
		description: {
			ram: "2GB",
			ssd: "40GB",
			cores: "2 núcleos",
			attrs: ["Proteção Anti-DDoS", "AMD Ryzen", "Cache externo", "Painel de controle"],
		},
	},
	{
		name: "VPS GAMER - 4GB",
		price: "90,00",
		link: "https://hostcloudbr.com",
		description: {
			ram: "4GB",
			ssd: "50GB",
			cores: "2 núcleos",
			attrs: ["Proteção Anti-DDoS", "AMD Ryzen", "Cache externo", "Painel de controle"],
		},
	},
	{
		name: "VPS GAMER - 6GB",
		price: "130,00",
		link: "https://hostcloudbr.com",
		description: {
			ram: "6GB",
			ssd: "60GB",
			cores: "3 núcleos",
			attrs: ["Proteção Anti-DDoS", "AMD Ryzen", "Cache externo", "Painel de controle"],
		},
	},
	{
		name: "VPS GAMER - 8GB",
		price: "170,00",
		link: "https://hostcloudbr.com",
		description: {
			ram: "8GB",
			ssd: "70GB",
			cores: "4 núcleos",
			attrs: ["Proteção Anti-DDoS", "AMD Ryzen", "Cache externo", "Painel de controle"],
		},
	},
	{
		name: "VPS GAMER - 10GB",
		price: "240,00",
		link: "https://hostcloudbr.com",
		description: {
			ram: "10GB",
			ssd: "80GB",
			cores: "6 núcleos",
			attrs: ["Proteção Anti-DDoS", "AMD Ryzen", "Cache externo", "Painel de controle"],
		},
	},

] as const;
