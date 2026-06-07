"use client";

import { Shield, Zap, Network, Server, Activity, Layers, Lock, TriangleAlert, ShieldPlus, CircleCheck } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

export function EnterpriseProtection() {
  return (
    <section className="py-24 px-4 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 space-y-4">
          <motion.div 
            initial={{ opacity: 0 }} 
            whileInView={{ opacity: 1 }} 
            className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-bold uppercase tracking-widest"
          >
            Proteção Enterprise
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tight">
            Cloudflare + Proteção L7
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto font-medium leading-relaxed">
            Nossa infraestrutura combina a robustez global da Cloudflare com filtragem em camadas para focar em estabilidade e disponibilidade.
          </p>
        </div>

        <div className="rounded-[2.5rem] border border-white/5 bg-[#0A0A0A]/80 backdrop-blur-md p-6 md:p-12 mb-12 overflow-visible shadow-2xl relative">
          <div className="flex flex-col lg:flex-row items-stretch gap-8 lg:gap-12 lg:justify-center relative z-10">
            
            {/* Internet / Ataques Side */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="lg:w-60 lg:flex-none flex flex-col items-center justify-center text-center px-6 py-8 rounded-2xl bg-white/5 border-2 border-red-500/20 relative overflow-hidden min-h-[12rem] shadow-inner"
            >
              <div className="flex flex-wrap gap-2 justify-center mb-4">
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-red-500/15 border border-red-500/30 text-[10px] font-bold text-red-400">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>ATAQUE
                </span>
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-purple-500/15 border border-purple-500/30 text-[10px] font-bold text-purple-400">
                  <span className="w-2 h-2 rounded-full bg-purple-500"></span>LEGÍTIMO
                </span>
              </div>
              <div className="w-14 h-14 rounded-2xl bg-red-500/20 flex items-center justify-center mb-4 ring-2 ring-red-500/30 shadow-[0_0_20px_rgba(239,68,68,0.2)]">
                <TriangleAlert className="w-7 h-7 text-red-500" />
              </div>
              <h3 className="text-lg font-black text-white mb-1 tracking-tight">Internet / Ataques</h3>
              <p className="text-xs text-gray-500 leading-relaxed font-bold uppercase tracking-tighter">Tráfego misto backbones Tier 1</p>
            </motion.div>

            {/* Flow Path 1 */}
            <div className="flex items-center justify-center flex-1 min-w-[3rem] w-full lg:min-w-16 min-h-[3rem] lg:min-h-0 relative">
              <div className="flex flex-col gap-4 w-24 lg:w-full">
                {[0, 0.5, 1].map((delay, i) => (
                  <div key={i} className="relative w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <motion.div 
                      animate={{ x: ["-100%", "1100%"] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear", delay }}
                      className="absolute top-0 left-0 w-4 h-full bg-gradient-to-r from-transparent via-red-500 to-transparent"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Scrubbing Center */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center p-6 rounded-2xl bg-[#0F1115] border-2 border-purple-500/20 shadow-2xl w-full lg:w-[320px] lg:flex-none relative overflow-hidden"
            >
              <div className="flex items-center gap-2 mb-6">
                <Shield className="w-4 h-4 text-purple-500 animate-pulse" />
                <p className="text-xs font-black uppercase tracking-[0.2em] text-white">Scrubbing Center</p>
              </div>
              
              <div className="grid grid-cols-1 gap-3 w-full">
                {[
                  { name: "Cloudflare Edge", desc: "Rede global", icon: <Image src="https://i.imgur.com/VhbqG6a.png" alt="Cloudflare" width={18} height={18} />, color: "orange" },
                  { name: "Mitigação L4", desc: "Filtragem de transporte", icon: <ShieldPlus className="w-4 h-4" />, color: "blue" },
                  { name: "Filtro L7", desc: "Camada de aplicação", icon: <Shield className="w-4 h-4" />, color: "purple" }
                ].map((scrub, i) => (
                  <div key={i} className={`flex items-center gap-4 p-3 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/5 transition-colors`}>
                    <div className="w-8 h-8 rounded-lg bg-black/40 flex items-center justify-center text-purple-400">
                      {scrub.icon}
                    </div>
                    <div className="flex-1 text-left text-[11px]">
                      <div className="font-bold text-white tracking-tight">{scrub.name}</div>
                      <div className="text-gray-500 text-[9px] font-black uppercase tracking-tighter">{scrub.desc}</div>
                    </div>
                    <CircleCheck className="w-3.5 h-3.5 text-green-500" />
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Flow Path 2 */}
            <div className="flex items-center justify-center flex-1 min-w-[3rem] w-full lg:min-w-16 min-h-[3rem] lg:min-h-0 relative">
              <div className="flex flex-col gap-4 w-24 lg:w-full">
                {[0, 0.5, 1].map((delay, i) => (
                  <div key={i} className="relative w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <motion.div 
                      animate={{ x: ["-100%", "1100%"] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear", delay }}
                      className="absolute top-0 left-0 w-10 h-full bg-gradient-to-r from-transparent via-purple-500 to-transparent"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Seu Servidor Side */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="lg:w-60 lg:flex-none flex flex-col items-center justify-center text-center px-6 py-8 rounded-2xl bg-purple-500/5 border-2 border-purple-500/30 shadow-[0_0_30px_rgba(168,85,247,0.1)] relative overflow-hidden"
            >
              <div className="w-14 h-14 rounded-2xl bg-purple-500/20 flex items-center justify-center mb-4 ring-2 ring-purple-500/30">
                <Server className="w-7 h-7 text-purple-500" />
              </div>
              <h3 className="text-lg font-black text-white mb-1 tracking-tight">Seu Servidor</h3>
              <p className="text-xs text-gray-500 leading-relaxed font-bold uppercase tracking-tighter">100% Estável, Tráfego Limpo</p>
              <div className="mt-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-[9px] font-black text-green-500 uppercase tracking-tighter">
                <Activity className="w-3 h-3" /> ONLINE AGORA
              </div>
            </motion.div>
          </div>

          {/* Feature Grid Melhorado */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16 pt-16 border-t border-white/5">
            {[
              { title: "Proteção L4/L7", desc: "Filtragem em camadas de transporte e aplicação.", icon: <Layers className="w-6 h-6" />, color: "purple" },
              { title: "Sempre Ativo", desc: "Mitigação 24/7 sem depender de detecção.", icon: <Zap className="w-6 h-6" />, color: "blue" },
              { title: "Game Firewall", desc: "Regras específicas para o protocolo FiveM.", icon: <Lock className="w-6 h-6" />, color: "pink" },
              { title: "BGP Anycast", desc: "Roteamento global via BGP de baixa latência.", icon: <Network className="w-6 h-6" />, color: "purple" },
              { title: "Inspect & Drop", desc: "Inspeção profunda de pacotes (DPI) na borda.", icon: <Shield className="w-6 h-6" />, color: "blue" },
              { title: "Tier 1 Backbones", desc: "Conectividade direta com principais provedores.", icon: <Activity className="w-6 h-6" />, color: "pink" }
            ].map((feat, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -5, scale: 1.02 }}
                className="group relative p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all duration-300"
              >
                {/* Glow de fundo no hover */}
                <div className={`absolute inset-0 rounded-3xl transition-opacity opacity-0 group-hover:opacity-10 bg-gradient-to-br ${
                  feat.color === 'purple' ? 'from-purple-600' : feat.color === 'blue' ? 'from-blue-600' : 'from-pink-600'
                } to-transparent`} />

                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-6">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                      feat.color === 'purple' ? 'bg-purple-500/10 text-purple-400 group-hover:bg-purple-500 group-hover:text-white group-hover:shadow-[0_0_20px_rgba(168,85,247,0.4)]' : 
                      feat.color === 'blue' ? 'bg-blue-500/10 text-blue-400 group-hover:bg-blue-500 group-hover:text-white group-hover:shadow-[0_0_20px_rgba(59,130,246,0.4)]' : 
                      'bg-pink-500/10 text-pink-400 group-hover:bg-pink-500 group-hover:text-white group-hover:shadow-[0_0_20px_rgba(236,72,153,0.4)]'
                    }`}>
                      {feat.icon}
                    </div>
                    <span className="text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded-md bg-white/5 border border-white/5 text-gray-500 group-hover:text-white group-hover:border-white/10 transition-colors">
                      Verified
                    </span>
                  </div>
                  
                  <h4 className="font-black text-white mb-2 tracking-tight uppercase text-sm group-hover:translate-x-1 transition-transform">
                    {feat.title}
                  </h4>
                  <p className="text-xs text-gray-500 leading-relaxed font-bold tracking-tight">
                    {feat.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
