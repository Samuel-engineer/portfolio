"use client"

import Image from "next/image"
import { m } from "framer-motion"
import { useMobile } from "@/hooks/use-mobile"
import { useLanguage } from "@/lib/i18n"

// Logos dans le même ordre que t.experience.items. `fit` règle le cadrage de chaque fichier.
const LOGOS: { src: string; fit: string }[] = [
  { src: "/images/sncf_logo.png", fit: "origin-left scale-[1.18] object-cover object-left" },
  { src: "/images/innovqube_logo.png", fit: "object-cover" },
  { src: "/images/efrei_logo.png", fit: "object-contain scale-[1.3]" },
  { src: "/images/inphb_logo.png", fit: "object-contain p-1" },
]

export function Timeline() {
  const isMobile = useMobile()
  const { t } = useLanguage()
  const experiences = t.experience.items

  return (
    <div
      className={`space-y-12 relative ${
        !isMobile
          ? "before:absolute before:inset-0 before:left-1/2 before:ml-0 before:-translate-x-px before:border-l-2 before:border-slate-700 before:h-full before:z-0"
          : ""
      }`}
    >
      {experiences.map((experience, index) => (
        <div
          key={index}
          className={`relative z-10 flex items-center ${index % 2 === 0 ? "md:flex-row-reverse" : "md:flex-row"}`}
        >
          <m.div
            className={`w-full md:w-1/2 ${index % 2 === 0 ? "md:pl-10" : "md:pr-10"}`}
            initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="relative overflow-hidden rounded-xl bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 p-6 transition-all duration-300 hover:border-blue-500/50">

              <div className="relative">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <h3 className="text-xl font-bold">{experience.title}</h3>
                  {LOGOS[index] && (
                    <div className="flex h-16 w-28 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-700/50 bg-white">
                      <Image
                        src={LOGOS[index].src}
                        alt={experience.company.split(",")[0]}
                        width={224}
                        height={128}
                        className={`h-full w-full ${LOGOS[index].fit}`}
                      />
                    </div>
                  )}
                </div>
                <div className="text-slate-400 mb-4">
                  {experience.company} | <span className="font-mono text-sm">{experience.period}</span>
                </div>
                <p className="text-slate-300">{experience.description}</p>
              </div>
            </div>
          </m.div>

          {!isMobile && (
            <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center">
              <m.div
                className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 z-10 flex items-center justify-center"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.3 }}
                viewport={{ once: true }}
              >
                <div className="w-2 h-2 rounded-full bg-white"></div>
              </m.div>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
