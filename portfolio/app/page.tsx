"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ProjectCard } from "@/components/project-card"
import { SkillCategories } from "@/components/skill-categories"
import { Timeline } from "@/components/timeline"
import { ContactForm } from "@/components/contact-form"
import { CreativeHero } from "@/components/creative-hero"
import { FloatingNav } from "@/components/floating-nav"
import { MouseFollower } from "@/components/mouse-follower"
import { ScrollProgress } from "@/components/scroll-progress"
import { SectionHeading } from "@/components/section-heading"
import { GlassmorphicCard } from "@/components/glassmorphic-card"
import { LanguageToggle } from "@/components/language-toggle"
import { useLanguage } from "@/lib/i18n"

// Données non traduites des projets (même ordre que t.projects.items)
// Données non traduites des projets (même ordre que t.projects.items)
// demoUrl et image sont optionnels : pas de bouton démo / visuel par défaut s'ils manquent.
const PROJECTS: {
  tags: string[]
  repoUrl?: string
  demoUrl?: string
  image?: string
  video?: string
}[] = [
  {
    tags: ["CrewAI", "Azure AI Foundry", "GPT-4o", "Streamlit"],
    repoUrl: "https://github.com/Samuel-engineer/agentic_market_researcher",
  },
  {
    tags: ["AWS Bedrock", "AWS CDK", "Guardrails", "X-Ray", "FastAPI", "Pytest"],
    repoUrl: "https://github.com/Samuel-engineer/advanced_chatbot",
    demoUrl: "https://master.d1wjg8m2v1mc12.amplifyapp.com/login",
    image: "/images/chatbot_thumbnail.webp",
  },
  {
    tags: ["Python", "LLM", "FastAPI", "React", "Redis", "Supabase"],
    demoUrl: "https://pathforge-t3fk.vercel.app/",
    image: "/images/pathforge_thumbnail.webp",
  },
  {
    tags: ["MLflow", "Docker", "FastAPI", "React"],
    repoUrl: "https://github.com/Samuel-engineer/maintenance_mlops",
  },
  {
    tags: ["Streamlit", "MediaPipe", "OpenCV", "Python"],
    repoUrl: "https://github.com/Samuel-engineer/FingerCount-and-FaceAnonymization",
    video: "/videos/demo-video.mp4",
  },
  {
    tags: ["Next.js", "AWS Amplify", "AWS CDK", "GitHub Actions"],
    demoUrl: "https://main.d1pak3r2dr315a.amplifyapp.com/",
    repoUrl: "https://github.com/Samuel-engineer/portfolio",
    image: "/images/portfolio_thumbnail.webp",
  },
]
const SOCIAL_LINKS = [
  { href: "https://github.com/Samuel-engineer", label: "GitHub", icon: Github, external: true },
  { href: "https://www.linkedin.com/in/samuelb-tan", label: "LinkedIn", icon: Linkedin, external: true },
  { href: "mailto:samuel-tan@outlook.fr", label: "Email", icon: Mail, external: false },
]

function SocialLinks() {
  return (
    <>
      {SOCIAL_LINKS.map(({ href, label, icon: Icon, external }) => (
        <Button key={label} asChild variant="social" size="icon">
          <Link
            href={href}
            aria-label={label}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            <Icon className="h-5 w-5" />
          </Link>
        </Button>
      ))}
    </>
  )
}

export default function Portfolio() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen bg-slate-900 text-slate-50 overflow-hidden">
      <MouseFollower />
      <ScrollProgress />
      <FloatingNav />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute -top-20 left-10 w-96 h-96 bg-blue-600 rounded-full filter blur-3xl opacity-10 animate-blob"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-600 rounded-full filter blur-3xl opacity-10 animate-blob animation-delay-4000"></div>
        </div>

        <LanguageToggle className="absolute top-6 right-6 z-20" />

        <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block">
              <div className="relative px-3 py-1 font-mono text-sm font-medium rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-4 mt-4">
                <span className="relative z-10">{t.hero.badge}</span>
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/10 to-indigo-500/10 animate-pulse"></span>
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              <span className="block">{t.hero.greeting}</span>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
                Toaly Samuel TAN
              </span>
            </h1>
            <p className="text-xl text-slate-400 max-w-[600px]">{t.hero.tagline}</p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button asChild variant="accent" size="lg" className="group">
                <a href="#projects">
                  {t.hero.viewProjects} <ArrowRight className="transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <Button asChild variant="subtle" size="lg">
                <a href="#contact">{t.hero.contactMe}</a>
              </Button>
            </div>
            <div className="flex gap-4 pt-4">
              <SocialLinks />
            </div>
          </div>
          <div className="flex justify-center">
            <CreativeHero />
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center items-start p-1">
            <div className="w-1.5 h-1.5 rounded-full bg-white/60 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 relative">
        <div className="container relative z-10">
          <SectionHeading title={t.about.title} subtitle={t.about.subtitle} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-stretch mt-16">
            <div className="relative">
              <div className="absolute -inset-4 rounded-xl bg-gradient-to-r from-blue-500/10 to-indigo-500/10 blur-xl opacity-70"></div>
              <div className="relative aspect-square rounded-xl overflow-hidden border border-slate-800">
                <Image
                  src="/images/author.jpg"
                  alt="Samuel Boris TAN"
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 w-full p-6">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
                    <span className="font-mono text-sm font-medium">{t.about.status}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-full">
              <GlassmorphicCard>
                {t.about.paragraphs.map((paragraph, index) => (
                  <p key={index} className={`text-lg text-slate-300 ${index > 0 ? "mt-4" : ""}`}>
                    {paragraph}
                  </p>
                ))}

                <div className="grid grid-cols-2 gap-4 mt-8">
                  <div className="space-y-1">
                    <div className="text-sm text-slate-400">{t.about.labels.name}</div>
                    <div className="font-medium">Toaly Samuel Boris TAN</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm text-slate-400">{t.about.labels.email}</div>
                    <div className="font-medium">samuel-tan@outlook.fr</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm text-slate-400">{t.about.labels.location}</div>
                    <div className="font-medium">{t.about.location}</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm text-slate-400">{t.about.labels.availability}</div>
                    <div className="font-medium text-emerald-500">{t.about.availability}</div>
                  </div>
                </div>

                <div className="mt-8">
                  <Button asChild variant="accent" size="lg">
                    <a href="/cv/cv_ing%C3%A9nieur.pdf" download="CV_Samuel_TAN.pdf">
                      <Download /> {t.about.download}
                    </a>
                  </Button>
                </div>
              </GlassmorphicCard>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32 relative">
        <div className="container relative z-10">
          <SectionHeading title={t.skills.title} subtitle={t.skills.subtitle} />

          <div className="mt-16">
            <SkillCategories />
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 relative">
        <div className="container relative z-10">
          <SectionHeading title={t.projects.title} subtitle={t.projects.subtitle} />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
            {PROJECTS.map((project, index) => (
              <ProjectCard
                key={index}
                title={t.projects.items[index].title}
                description={t.projects.items[index].description}
                tags={project.tags}
                image={project.image}
                video={project.video}
                demoUrl={project.demoUrl}
                repoUrl={project.repoUrl}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-32 relative">
        <div className="container relative z-10">
          <SectionHeading title={t.experience.title} subtitle={t.experience.subtitle} />

          <div className="mt-16">
            <Timeline />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 relative">
        <div className="container relative z-10">
          <SectionHeading title={t.contact.title} subtitle={t.contact.subtitle} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-stretch mt-16">
            <GlassmorphicCard>
              <h3 className="text-2xl font-bold mb-6">{t.contact.infoTitle}</h3>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center">
                    <Mail className="h-5 w-5 text-blue-400" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-400">{t.about.labels.email}</div>
                    <div className="font-medium">samuel-tan@outlook.fr</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center">
                    <Linkedin className="h-5 w-5 text-blue-400" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-400">LinkedIn</div>
                    <div className="font-medium">linkedin.com/in/samuelb-tan</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center">
                    <Github className="h-5 w-5 text-blue-400" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-400">GitHub</div>
                    <div className="font-medium">github.com/Samuel-engineer</div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-slate-800">
                <h4 className="text-lg font-medium mb-4">{t.contact.statusTitle}</h4>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
                  <span>{t.contact.status}</span>
                </div>
              </div>
            </GlassmorphicCard>

            <ContactForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-12">
        <div className="container flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <Link href="/" className="font-bold text-xl">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">Samuel</span>
              <span className="text-white">TAN</span>
            </Link>
            <p className="text-sm text-slate-400 mt-2">
              © {new Date().getFullYear()} Samuel Boris TAN. {t.footer.rights}
            </p>
          </div>
          <div className="flex gap-4">
            <SocialLinks />
          </div>
        </div>
      </footer>
    </div>
  )
}
