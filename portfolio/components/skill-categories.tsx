"use client"

import type { LucideIcon } from "lucide-react"
import { Brain, BrainCircuit, Cloud, Database } from "lucide-react"
import { motion } from "framer-motion"

import { useLanguage } from "@/lib/i18n"

type SkillItem = {
  name: string
  level: number
  // Compétence principale : point bleu + pastille "core"
  core?: boolean
}

type SkillCategory = {
  title: string
  subtitle: string
  icon: LucideIcon
  skills: SkillItem[]
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "GenAI & Autonomous Agents",
    subtitle: "Orchestration, RAG & LLM pipelines",
    icon: BrainCircuit,
    skills: [
      { name: "RAG", level: 40 },
      { name: "LangChain", level: 10 },
      { name: "CrewAI", level: 10 },
      { name: "Hugging Face", level: 40 },
      { name: "Ollama", level: 40 },
      { name: "Strands Agents", level: 20 },
      { name: "Guardrails & Prompt Caching", level: 15 },
    ],
  },
  {
    title: "Cloud & Infrastructure as Code",
    subtitle: "Serverless, deployment & observability",
    icon: Cloud,
    skills: [
      { name: "AWS (Bedrock, Lambda, S3)", level: 30 },
      { name: "AWS CDK", level: 40 },
      { name: "CloudWatch & X-Ray", level: 20 },
      { name: "Azure", level: 30 },
      { name: "Docker", level: 40 },
      { name: "CI/CD & Git", level: 30 },
    ],
  },
  {
    title: "Machine Learning & MLOps",
    subtitle: "Modeling, training & tracking",
    icon: Brain,
    skills: [
      { name: "Python", level: 70, core: true },
      { name: "PyTorch", level: 40 },
      { name: "Scikit-Learn", level: 30 },
      { name: "MLflow", level: 30 },
      { name: "Pytest", level: 15 },
    ],
  },
  {
    title: "Backend & Data",
    subtitle: "High-performance APIs & persistence",
    icon: Database,
    skills: [
      { name: "FastAPI", level: 40 },
      { name: "PostgreSQL", level: 30 },
      { name: "ChromaDB", level: 20 },
      { name: "OpenSearch Serverless", level: 30 },
      { name: "Redis", level: 30 },
    ],
  },
]

// Niveau en 3 paliers : 1 = notions (<= 20), 2 = pratique (<= 40), 3 = maîtrise (> 40)
function toRank(level: number): 1 | 2 | 3 {
  return level <= 20 ? 1 : level <= 40 ? 2 : 3
}

function SkillRow({ name, level, core }: SkillItem) {
  const rank = toRank(level)
  const { t } = useLanguage()
  return (
    <li className="group/skill -m-2 rounded-lg border border-transparent p-2 transition-colors duration-200 hover:border-blue-500/50 hover:bg-blue-500/[0.06]">
      <div className="mb-2 flex items-center gap-2 text-sm">
        <span
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
            core ? "bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.8)]" : "bg-slate-500"
          }`}
          aria-hidden="true"
        />
        <span className="truncate font-medium text-slate-100">{core && <span className="sr-only">{t.skills.coreSr} </span>}{name}</span>
        {core && (
          <span className="rounded-full border border-sky-400/40 bg-sky-400/10 px-2 py-px font-mono text-[11px] font-medium leading-4 text-sky-300">
            {t.skills.core}
          </span>
        )}
        <span className="ml-auto font-mono text-xs text-slate-300">{t.skills.levels[rank - 1]}</span>
      </div>

      <div className="flex gap-1.5" aria-hidden="true">
        {[1, 2, 3].map((step) => (
          <motion.span
            key={step}
            className={`h-1.5 flex-1 rounded-full ${
              step <= rank ? "bg-gradient-to-r from-blue-600 to-sky-400" : "bg-slate-700/60"
            }`}
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.4, delay: 0.1 + step * 0.1 }}
            viewport={{ once: true }}
            style={{ originX: 0 }}
          />
        ))}
      </div>    </li>
  )
}

export function SkillCategories() {
  const { t } = useLanguage()
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {SKILL_CATEGORIES.map(({ icon: Icon, skills }, index) => {
        const { title, subtitle } = t.skills.categories[index]
        return (
        <motion.div
          key={title}
          className="group rounded-2xl border border-slate-700/60 bg-gradient-to-b from-slate-800/60 to-slate-800/30 p-6 shadow-xl shadow-black/20 backdrop-blur-sm transition-colors duration-300 hover:border-blue-500/40 sm:p-7"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
          viewport={{ once: true }}
        >
          <div className="mb-7 flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-gradient-to-b from-slate-800 to-slate-900 shadow-[0_0_20px_rgba(59,130,246,0.25)] transition-shadow group-hover:shadow-[0_0_28px_rgba(59,130,246,0.4)]">
              <Icon className="h-6 w-6 text-sky-400" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-50">{title}</h3>
              <p className="text-sm text-slate-400">{subtitle}</p>
            </div>
          </div>

          <ul className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2" aria-label={`${title} ${t.skills.listLabel}`}>
            {skills.map((skill) => (
              <SkillRow key={skill.name} {...skill} />
            ))}
          </ul>
        </motion.div>
        )
      })}
    </div>
  )
}
