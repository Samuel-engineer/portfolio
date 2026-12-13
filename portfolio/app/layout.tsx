import type { Metadata } from 'next'
import { Fira_Code, Inter } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '@/lib/i18n'

// Titres & texte : Inter. Badges & chiffres : Fira Code (classe `font-mono`).
const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' })
const firaCode = Fira_Code({ subsets: ['latin'], display: 'swap', variable: '--font-fira-code' })

const title = "Toaly Samuel TAN · AI/ML Engineer"
const description =
  "AI/ML engineer specialized in generative AI, multi-agent systems and MLOps: RAG, CrewAI, PyTorch, FastAPI, AWS (Bedrock, Lambda, CDK)."

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Samuel Boris TAN", url: "https://github.com/Samuel-engineer" }],
  keywords: ["AI Engineer", "ML Engineer", "Generative AI", "RAG", "Multi-agent", "MLOps", "AWS", "Bedrock", "Python"],
  openGraph: {
    type: "website",
    locale: "en_US",
    title,
    description,
    siteName: "Samuel Boris TAN",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${firaCode.variable}`}>
      <body className="font-sans antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  )
}
