export type DedicatedPlan = {
  name: string
  freq: string
  cores: number
  threads: number
  ram: string
  ssd: string
  price: number
  processor: "AMD" | "Intel"
  popular?: boolean
}

export const dedicatedPlans: DedicatedPlan[] = [
  { name: "AMD Ryzen 5 5600X", freq: "3.7GHz - 4.6GHz", cores: 6, threads: 12, ram: "64GB DDR4", ssd: "1TB NVMe", price: 950.0, processor: "AMD" },
  { name: "AMD Ryzen 7 7700X", freq: "4.5GHz - 5.4GHz", cores: 8, threads: 16, ram: "128GB DDR5", ssd: "2TB NVMe", price: 1550.0, popular: true, processor: "AMD" },
  { name: "AMD Ryzen 9 9950X", freq: "4.3GHz - 5.7GHz", cores: 16, threads: 32, ram: "128GB DDR5", ssd: "2TB NVMe", price: 2500.0, processor: "AMD" },
  { name: "Intel i9 14900k", freq: "Até 5.3GHz", cores: 24, threads: 32, ram: "128GB DDR4", ssd: "1TB NVMe", price: 3500.0, processor: "Intel" },
]

