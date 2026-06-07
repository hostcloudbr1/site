import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Servidor Minecraft | HostCloudBR",
  description:
    "Hospedagem de servidores Minecraft com foco em desempenho, estabilidade e baixa latência.",
  alternates: {
    canonical: "https://hostcloudbr.com/minecraft",
  },
  keywords: [
    "HostCloudBR",
    "servidor minecraft",
    "host minecraft",
    "hospedagem minecraft",
    "minecraft java",
    "minecraft bedrock",
    "paper",
    "forge",
    "fabric",
    "modpacks",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://hostcloudbr.com/minecraft",
    title: "Servidor Minecraft | HostCloudBR",
    description:
      "Hospedagem de servidores Minecraft com foco em desempenho, estabilidade e baixa latência.",
    siteName: "HostCloudBR",
    images: [
      {
        url: "https://hostcloudbr.com/placeholder-logo.png",
        width: 1280,
        height: 630,
        alt: "HostCloudBR - Minecraft",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Servidor Minecraft | HostCloudBR",
    description:
      "Hospedagem de servidores Minecraft com foco em desempenho, estabilidade e baixa latência.",
    images: [
      {
        url: "https://hostcloudbr.com/placeholder-logo.png",
        width: 1280,
        height: 630,
        alt: "HostCloudBR - Minecraft",
      },
    ],
  },
}

export default function MinecraftLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
