"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight, Github, Layers } from "lucide-react"
import { m } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/lib/i18n"

interface ProjectCardProps {
  title: string
  description: string
  tags: string[]
  image?: string
  video?: string
  demoUrl?: string
  repoUrl?: string
}

// Zone visuelle commune à toutes les cartes : même ratio, même cadrage, même voile sombre.
const MEDIA_CLASS = "h-full w-full object-cover object-top transition-transform duration-700"

export function ProjectCard({ title, description, tags, image, video, demoUrl, repoUrl }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const { t } = useLanguage()
  // La vidéo ne se charge et ne joue que lorsqu'elle est visible à l'écran.
  useEffect(() => {
    const el = videoRef.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void el.play().catch(() => {})
      else el.pause()
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [video])

  const zoom = isHovered ? "scale-105" : "scale-100"

  return (
    <m.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="group h-full"
    >
      <div
        className="relative flex h-full flex-col overflow-hidden rounded-xl border border-slate-700/50 bg-slate-800/50 backdrop-blur-sm transition-all duration-300 group-hover:border-blue-500/50"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="relative aspect-video overflow-hidden border-b border-slate-700/50 bg-slate-900">
          {video ? (
            <video
              ref={videoRef}
              src={video}
              poster={image}
              aria-label={title}
              muted
              loop
              playsInline
              preload="none"
              className={`${MEDIA_CLASS} ${zoom}`}
            />
          ) : image ? (
            <Image
              src={image}
              alt={title}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              className={`${MEDIA_CLASS} ${zoom}`}
            />
          ) : (
            // Pas de visuel : fond sombre aux couleurs du site, avec les technologies principales.
            <div
              className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950 p-6 text-center"
              role="img"
              aria-label={title}
            >
              <Layers className="h-10 w-10 text-sky-400/70" aria-hidden="true" />
              <p className="font-mono text-xs text-slate-400">{tags.slice(0, 3).join(" · ")}</p>
            </div>
          )}
          {/* Voile commun : uniformise les captures claires et sombres */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-blue-500/10 to-indigo-500/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="mb-2 text-xl font-bold">{title}</h3>
          <p className="mb-4 text-slate-400">{description}</p>
          <div className="mb-6 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="bg-slate-700/50 text-slate-300 hover:bg-slate-700">
                {tag}
              </Badge>
            ))}
          </div>
          {/* Pied de carte collé en bas : boutons alignés d'une carte à l'autre */}
          <div className="mt-auto flex min-h-[3.5rem] items-center justify-between border-t border-slate-700/50 pt-4">
            {repoUrl ? (
              <Button variant="ghost" size="sm" className="text-slate-400 hover:bg-slate-700/50 hover:text-white" asChild>
                <Link href={repoUrl} target="_blank" rel="noopener noreferrer">
                  <Github className="mr-2 h-4 w-4" />
                  {t.projects.code}
                </Link>
              </Button>
            ) : (
              <span />
            )}
            {demoUrl && (
              <Button size="sm" variant="accent" asChild>
                <Link href={demoUrl} target="_blank" rel="noopener noreferrer">
                  {t.projects.demo}
                  <ArrowUpRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </m.div>
  )
}
