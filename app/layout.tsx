import type React from "react"
import { Footer } from "@/components/footer"
import { NavbarComponent } from "@/components/navbar"
import { siteConfig } from "@/config/site"
import "@/styles/globals.css"
import clsx from "clsx"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"

export const metadata: Metadata = {
  title: {
    default: "Plataforma de servidores de jogos e VPS no Brasil | HostCloudBR",
    template: `%s - ${siteConfig.name}`,
  },
  description:
    "Hospedagem e VPS com foco em desempenho, estabilidade e baixa latência. Proteção em camadas com Cloudflare + Rocket Network + XDP.",
  applicationName: "HostCloudBR",
  creator: "HostCloudBR",
  publisher: "HostCloudBR",
  authors: [{ name: "HostCloudBR" }],
  generator: "Next.js",
  referrer: "origin-when-cross-origin",
  robots: {
    index: true,
    follow: true,
    nosnippet: false,
    noarchive: false,
    nocache: false,
    noimageindex: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://hostcloudbr.com",
  },
  keywords: [
    "HostCloudBR",
    "hospedagem de jogos no Brasil",
    "vps gamer",
    "servidor minecraft",
    "servidor fivem",
    "servidor dedicado",
    "proteção ddos",
    "baixa latência",
    "ssd nvme",
  ],
  openGraph: {
    title: "Hospedagem de Jogos no Brasil | HostCloudBR",
    description:
      "Hospedagem e VPS com foco em desempenho, estabilidade e baixa latência. Proteção em camadas com Cloudflare + Rocket Network + XDP.",
    url: "https://hostcloudbr.com/",
    siteName: "HostCloudBR",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "https://hostcloudbr.com/placeholder-logo.png",
        width: 1280,
        height: 630,
        alt: "HostCloudBR - Hospedagem de Jogos no Brasil",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hospedagem de Jogos no Brasil | HostCloudBR",
    description:
      "Hospedagem e VPS com foco em desempenho, estabilidade e baixa latência.",
    images: [
      {
        url: "https://hostcloudbr.com/placeholder-logo.png",
        width: 1280,
        height: 630,
        alt: "HostCloudBR - Hospedagem de Jogos no Brasil",
      },
    ],
  },
  icons: {
    icon: "/favicon.ico",
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
}

const inter = Inter({ subsets: ["latin"] })

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "HostCloudBR",
              url: "https://hostcloudbr.com",
              description:
                "Hospedagem e VPS com foco em desempenho, estabilidade e baixa latência.",
            }),
          }}
        />
        <meta name="language" content="pt-BR" />
        <meta name="rating" content="general" />
        <meta name="distribution" content="global" />
        <link rel="canonical" href="https://hostcloudbr.com/" />
      </head>
      <body
        className={clsx(
          "min-h-screen bg-[#05020a] text-zinc-100 antialiased",
          inter.className,
        )}
      >

        <ThemeProvider defaultTheme="dark" storageKey="hostcloudbr-theme">
          <div className="relative flex flex-col">
            <NavbarComponent />
            <main className="relative bg-[#05020a]">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
