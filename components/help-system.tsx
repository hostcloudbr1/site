"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { MessageCircle, Send, X, Sparkles } from "lucide-react"

const WHATSAPP_NUMBER = "5524992430751"

export default function HelpSystem() {
  const [isOpen, setIsOpen] = useState(false)
  const [message, setMessage] = useState("")
  const textareaRef = useRef<HTMLTextAreaElement | null>(null)

  const quickMessages = useMemo(
    () => [
      "Quero ajuda para escolher um plano.",
      "Quero um orçamento para servidor dedicado.",
      "Quero proteção Anti-DDoS.",
      "Quero migrar meu servidor para a HostCloudBR.",
    ],
    [],
  )

  const openWhatsApp = useCallback((text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(trimmed)}`
    window.open(url, "_blank", "noopener,noreferrer")
  }, [])

  const close = useCallback(() => {
    setIsOpen(false)
  }, [])

  const handleSend = useCallback(() => {
    openWhatsApp(message)
  }, [message, openWhatsApp])

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close()
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [close, isOpen])

  useEffect(() => {
    if (!isOpen) return
    const id = window.setTimeout(() => {
      textareaRef.current?.focus()
    }, 50)
    return () => window.clearTimeout(id)
  }, [isOpen])

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="w-14 h-14 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg hover:opacity-95 transition-opacity flex items-center justify-center"
          aria-label="Abrir atendimento"
          aria-expanded={isOpen}
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      </div>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={close} aria-hidden="true" />
          <div className="fixed bottom-24 right-6 z-50 w-[380px] max-w-[calc(100vw-48px)]">
            <div className="rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 shadow-2xl bg-white dark:bg-gray-900">
              <div className="p-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-bold leading-tight">Atendimento HostCloudBR</div>
                      <div className="flex items-center gap-2 text-white/90 text-xs">
                        <span className="inline-flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-green-300" aria-hidden="true" />
                          Online agora
                        </span>
                        <span aria-hidden="true">•</span>
                        <span>WhatsApp</span>
                      </div>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={close}
                  className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                  aria-label="Fechar"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4">
                <div className="mb-4">
                  <div className="inline-flex max-w-[90%] rounded-2xl rounded-bl-md bg-gray-100 dark:bg-gray-800 px-4 py-3 text-sm text-gray-900 dark:text-gray-100 border border-gray-200 dark:border-gray-700">
                    Não tem certeza de qual plano escolher? Selecione um assunto ou escreva sua mensagem.
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {quickMessages.map((text) => (
                    <button
                      key={text}
                      type="button"
                      onClick={() => {
                        openWhatsApp(text)
                        close()
                      }}
                      className="px-3 py-2 rounded-full bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 hover:border-purple-300 dark:hover:border-purple-700 transition-colors text-xs text-gray-800 dark:text-gray-200"
                    >
                      {text}
                    </button>
                  ))}
                </div>

                <div className="flex gap-2 items-end">
                  <textarea
                    ref={textareaRef}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault()
                        if (!message.trim()) return
                        handleSend()
                        close()
                      }
                    }}
                    rows={2}
                    placeholder="Escreva sua mensagem…"
                    className="flex-1 resize-none px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!message.trim()) return
                      handleSend()
                      close()
                    }}
                    className="h-10 w-10 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white flex items-center justify-center hover:opacity-95 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed"
                    aria-label="Enviar"
                    disabled={!message.trim()}
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
                <div className="mt-3 text-xs text-gray-500 dark:text-gray-400">
                  Enter envia • Shift+Enter quebra linha • Você será redirecionado para o WhatsApp
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  )
}
