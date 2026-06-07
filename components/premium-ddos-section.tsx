"use client"

import { motion } from "framer-motion"
import { Shield, Zap, ArrowRight } from "lucide-react"
import Image from "next/image"

export function PremiumDdosSection() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="max-w-7xl mx-auto px-4 mb-20"
    >
      <div className="relative group overflow-hidden rounded-[2rem] bg-[#0A0A0A] border border-white/5 hover:border-purple-500/30 transition-all duration-700 shadow-2xl">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[120px] pointer-events-none group-hover:bg-purple-600/10 transition-colors duration-700" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-pink-600/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
        
        <div className="relative z-10 p-8 md:p-14 flex flex-col lg:flex-row items-center justify-between gap-16">
          {/* Left Side: Content */}
          <div className="flex-1 space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[10px] font-black uppercase tracking-[0.2em] mb-2">
                <Shield className="w-3 h-3" /> Infraestrutura Enterprise
              </div>
              <h3 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter leading-none">
                Proteção <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600 font-black">AntiDDoS Premium</span>
              </h3>
              <p className="text-lg text-gray-400 font-medium leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Todos os nossos serviços contam com mitigação especializada para jogos e tráfego de borda, 
                utilizando tecnologias de ponta para garantir latência zero e disponibilidade total.
              </p>
            </div>

            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <div className="group/item flex items-center gap-3 px-5 py-3 rounded-2xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.05] transition-all duration-300">
                <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400 group-hover/item:scale-110 transition-transform">
                  <Shield className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest leading-none mb-1">Mitigação</div>
                  <div className="text-xs font-bold text-gray-200 uppercase tracking-tight">Filtros XDP em Tempo Real</div>
                </div>
              </div>

              <div className="group/item flex items-center gap-3 px-5 py-3 rounded-2xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.05] transition-all duration-300">
                <div className="w-8 h-8 rounded-lg bg-pink-500/20 flex items-center justify-center text-pink-400 group-hover/item:scale-110 transition-transform">
                  <Zap className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest leading-none mb-1">Conectividade</div>
                  <div className="text-xs font-bold text-gray-200 uppercase tracking-tight">Borda Anycast 100Tbps+</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Partners */}
          <div className="flex flex-col gap-5 min-w-full lg:min-w-[380px]">
            {/* Gamers Club Card */}
            <div className="relative group/partner overflow-hidden rounded-3xl bg-gradient-to-br from-white/[0.05] to-transparent border border-white/5 hover:border-blue-500/30 transition-all duration-500 p-6">
              <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover/partner:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 flex items-center gap-6">
                <div className="w-20 h-20 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-center shadow-2xl group-hover/partner:scale-105 transition-transform duration-500 p-3">
                  <Image 
                    src="/partners/gamersclub.ico" 
                    alt="Gamers Club" 
                    width={48} 
                    height={48} 
                    className="object-contain"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em]">Partner</span>
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                  </div>
                  <h4 className="text-xl font-black text-white uppercase tracking-tight mb-1">Gamers Club</h4>
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Filtros de Borda Gaming</p>
                </div>
              </div>
            </div>

            {/* Cloudflare Card */}
            <div className="relative group/partner overflow-hidden rounded-3xl bg-gradient-to-br from-white/[0.05] to-transparent border border-white/5 hover:border-orange-500/30 transition-all duration-500 p-6">
              <div className="absolute inset-0 bg-orange-500/5 opacity-0 group-hover/partner:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 flex items-center gap-6">
                <div className="w-20 h-20 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-center shadow-2xl group-hover/partner:scale-105 transition-transform duration-500 p-3">
                  <Image 
                    src="/partners/cloudflare.png" 
                    alt="Cloudflare Magic Transit" 
                    width={56} 
                    height={56} 
                    className="object-contain"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-black text-orange-400 uppercase tracking-[0.2em]">Infrastructure</span>
                    <div className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                  </div>
                  <h4 className="text-xl font-black text-white uppercase tracking-tight mb-1 font-sans">Cloudflare</h4>
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest font-sans">Magic Transit Layer 3/4</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
