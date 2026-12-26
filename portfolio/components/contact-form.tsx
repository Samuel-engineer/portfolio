"use client"

import type React from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import { Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { useLanguage } from "@/lib/i18n"

const CONTACT_EMAIL = "samuel-tan@outlook.fr"
const FIELD_CLASS = "bg-slate-900/50 border-slate-700 focus:border-blue-500 focus:ring-blue-500/20"

export function ContactForm() {
  const { toast } = useToast()
  const { t } = useLanguage()
  const f = t.contact.form
  const [submitted, setSubmitted] = useState(false)

  // Pas de backend : on ouvre la messagerie du visiteur avec un brouillon prérempli.
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get("name") ?? "").trim()
    const email = String(data.get("email") ?? "").trim()
    const subject = String(data.get("subject") ?? "").trim()
    const message = String(data.get("message") ?? "").trim()
    const body = `${message}\n\n${f.mailBodyFrom}: ${name} <${email}>`
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    toast({ title: f.toastTitle, description: f.toastDescription })
    setSubmitted(true)
  }

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      toast({ title: f.copied, description: CONTACT_EMAIL })
    } catch {
      // Presse-papiers indisponible : l'adresse reste affichée et sélectionnable.
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="h-full"
    >
      <div className="relative h-full overflow-hidden rounded-xl bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 p-6 transition-all duration-300 hover:border-blue-500/50">
        <div className="relative">
          <h3 className="text-2xl font-bold mb-6">{f.title}</h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input name="name" autoComplete="name" placeholder={f.name} aria-label={f.name} required className={FIELD_CLASS} />
            <Input
              type="email"
              name="email"
              autoComplete="email"
              placeholder={f.email}
              aria-label={f.email}
              required
              className={FIELD_CLASS}
            />
            <Input name="subject" placeholder={f.subject} aria-label={f.subject} required className={FIELD_CLASS} />
            <Textarea
              name="message"
              placeholder={f.message}
              aria-label={f.message}
              rows={5}
              required
              className={FIELD_CLASS}
            />
            <Button type="submit" variant="accent" size="lg" className="w-full">
              {f.send} <Send className="ml-2 h-4 w-4" />
            </Button>
            {submitted && (
              <p className="text-sm text-slate-400" role="status">
                {f.fallback} <span className="select-all font-medium text-slate-200">{CONTACT_EMAIL}</span>{" "}
                <button type="button" onClick={copyAddress} className="text-blue-400 underline hover:text-blue-300">
                  {f.copy}
                </button>
              </p>
            )}
          </form>
        </div>
      </div>
    </motion.div>
  )
}
