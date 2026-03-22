"use client"

import { useState, type ReactNode } from "react"
import Image from "next/image"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { IBDPrevalenceChart } from "@/components/ibd-prevalence-chart"
import { SiteFooter } from "@/components/site-footer"
import { WaitlistForm } from "@/components/waitlist-form"
import { WorkflowShowcase, type WorkflowStep } from "@/components/workflow-showcase"
import { ArrowRight, BookOpen, CalendarRange, ChartSpline, ChevronRight, Menu, ShieldCheck, Stethoscope, X } from "lucide-react"

const navItems = [
  { label: "Platform", href: "#platform" },
  { label: "Workflow", href: "#workflow" },
  { label: "Evidence", href: "#evidence" },
  { label: "Supporters", href: "#supporters" },
  { label: "FAQ", href: "#faq" },
]

const platformCards = [
  {
    title: "Daily capture",
    description: "Meals, symptoms, and notes are logged in one flow that feels quick enough to keep using.",
    eyebrow: "01",
  },
  {
    title: "Pattern review",
    description: "Trend lines and wellness summaries make change visible before the next appointment arrives.",
    eyebrow: "02",
  },
  {
    title: "Visit prep",
    description: "A cleaner record gives patients and clinicians more context than memory alone can provide.",
    eyebrow: "03",
  },
]

const signalItems = [
  { label: "Built for", value: "Crohn's and ulcerative colitis" },
  { label: "Focus", value: "Symptoms, meals, and clearer trends" },
  { label: "Experience", value: "Calm tracking for clinical context" },
]

const workflowSteps: WorkflowStep[] = [
  {
    label: "Home dashboard",
    title: "Start from one calm command center",
    description:
      "The app opens with meals, symptom status, and the latest signals together so the next action stays obvious instead of hidden behind tabs.",
    imageSrc: "/app-screens/home-dashboard.png",
    imageAlt: "Home dashboard screen",
    imageWidth: 634,
    imageHeight: 1294,
    imageType: "phone",
  },
  {
    label: "Meal planner",
    title: "Log food without slowing the day down",
    description:
      "Meal tracking is organized by routine and made lightweight enough for repeated daily use, which matters more than any flashy analytics panel.",
    imageSrc: "/app-screens/meal-planner.png",
    imageAlt: "Meal planner screen",
    imageWidth: 634,
    imageHeight: 1294,
    imageType: "phone",
  },
  {
    label: "Symptom tracker",
    title: "Capture symptoms with better clinical memory",
    description:
      "Structured symptom logging reduces the guesswork that usually shows up when patients try to reconstruct the week from memory during a visit.",
    imageSrc: "/app-screens/symptom-tracker.png",
    imageAlt: "Symptom tracker screen",
    imageWidth: 634,
    imageHeight: 1294,
    imageType: "phone",
  },
  {
    label: "Insights",
    title: "Turn daily entries into readable patterns",
    description:
      "Insights views bring symptom trends and wellness scoring together so changes feel interpretable, not buried in raw logs.",
    imageSrc: "/app-screens/insights.png",
    imageAlt: "Insights screen",
    imageWidth: 634,
    imageHeight: 1294,
    imageType: "phone",
  },
]

const evidenceItems = [
  {
    icon: BookOpen,
    title: "Research-informed",
    description: "The product direction is grounded in review work on diet, IBD management, and the day-to-day gaps patients still face.",
  },
  {
    icon: ShieldCheck,
    title: "Focused scope",
    description: "The app is framed as a support tool for tracking and care conversations, not as a replacement for clinicians or treatment plans.",
  },
  {
    icon: Stethoscope,
    title: "Practical output",
    description: "The value is not more data. It is better context for pattern recognition and better conversations between appointments.",
  },
]

const faqItems = [
  {
    question: "Who is MyIBDCompass for?",
    answer:
      "It is designed for people living with Crohn's disease or ulcerative colitis who want a cleaner way to track symptoms, meals, and day-to-day changes.",
  },
  {
    question: "Is this replacing a doctor or dietitian?",
    answer:
      "No. It supports self-monitoring and visit preparation, but diagnosis, treatment decisions, and medical advice still belong with qualified clinicians.",
  },
  {
    question: "Why is the product focused on a few workflows instead of many features?",
    answer:
      "A tighter workflow is more useful for adherence. The goal is to reduce noise so logging and review stay sustainable over time.",
  },
  {
    question: "How do people get access?",
    answer:
      "The site directs interested patients, clinicians, and supporters to a waitlist for launch updates and early access information.",
  },
]

function AccentText({ children }: { children: ReactNode }) {
  return <span className="hero-accent">{children}</span>
}

function SectionHeading({
  label,
  title,
  description,
}: {
  label: string
  title: ReactNode
  description: ReactNode
}) {
  return (
    <div className="space-y-5">
      <div className="section-kicker">{label}</div>
      <h2 className="max-w-3xl text-4xl font-semibold tracking-tight text-white md:text-5xl">{title}</h2>
      <p className="max-w-2xl text-base leading-8 text-slate-300 md:text-lg">{description}</p>
    </div>
  )
}

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="site-shell">
        <div className="site-grid" />
        <div className="site-glow site-glow-primary" />
        <div className="site-glow site-glow-secondary" />
      </div>

      <header className="sticky top-0 z-50 border-b border-white/8 bg-[rgba(6,10,20,0.78)] backdrop-blur-2xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 md:px-6">
          <a href="#top" className="flex items-center gap-3 text-white">
            <Image src="/Logo.png" alt="MyIBDCompass logo" width={44} height={43} className="h-auto w-11 shrink-0" priority />
            <div>
              <div className="text-base font-semibold tracking-[0.02em]">MyIBDCompass</div>
              <div className="text-xs text-slate-400">A clearer IBD tracking workflow</div>
            </div>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="text-sm text-slate-300 transition hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsWaitlistOpen(true)}
              className="brand-button hidden rounded-full px-5 py-2.5 text-sm font-medium transition lg:inline-flex"
            >
              Join waitlist
            </button>
            <button
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="brand-outline inline-flex rounded-full p-2.5 text-slate-100 transition md:hidden"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-white/8 px-4 py-5 md:hidden">
            <nav className="mx-auto flex max-w-7xl flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm text-slate-300"
                >
                  {item.label}
                </a>
              ))}
              <button
                onClick={() => {
                  setMobileMenuOpen(false)
                  setIsWaitlistOpen(true)
                }}
                className="brand-button mt-2 rounded-full px-5 py-3 text-sm font-medium transition"
              >
                Join waitlist
              </button>
            </nav>
          </div>
        )}
      </header>

      <main id="top" className="relative mx-auto max-w-7xl px-4 pb-24 md:px-6 md:pb-32">
        <section className="grid gap-10 py-12 md:py-16 xl:grid-cols-[1.02fr_0.98fr] xl:items-center">
          <div className="space-y-8">
            <div className="section-kicker">Built for life between appointments</div>

            <div className="space-y-6">
              <h1 className="max-w-4xl text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl md:text-6xl xl:text-[4.15rem]">
                An easier, clearer way to track <AccentText>life with IBD</AccentText>.
              </h1>
              <p className="max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
                MyIBDCompass brings meals, symptoms, and daily changes into one calm workflow that feels lighter to use
                and easier to understand.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <button
                onClick={() => setIsWaitlistOpen(true)}
                className="brand-button inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition"
              >
                Join waitlist
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="#workflow"
                className="brand-outline inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition"
              >
                View product workflow
                <ChevronRight className="h-4 w-4" />
              </a>
            </div>

          </div>

          <div className="hero-panel">
            <div className="hero-panel-top">
              <div>
                <div className="text-sm uppercase tracking-[0.22em] text-slate-400">Live product preview</div>
                <div className="mt-2 text-2xl font-semibold text-white">Mobile workflow built for clarity</div>
              </div>
              <div className="status-pill">
                <span className="status-dot" />
                Calm and focused
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-[0.64fr_1.36fr]">
              <div className="space-y-3">
                {signalItems.map((item) => (
                  <div key={item.label} className="signal-card">
                    <div className="text-xs uppercase tracking-[0.22em] text-slate-500">{item.label}</div>
                    <div className="mt-2 text-[1.05rem] font-medium leading-7 text-slate-100">{item.value}</div>
                  </div>
                ))}
              </div>

              <div className="showcase-frame">
                <div className="showcase-phone">
                  <Image
                    src="/app-screens/home-dashboard.png"
                    alt="MyIBDCompass home dashboard preview"
                    width={634}
                    height={1294}
                    className="h-auto w-full rounded-[2rem]"
                    priority
                  />
                </div>

              </div>
            </div>
          </div>
        </section>

        <section id="platform" className="grid gap-12 py-20 md:py-28 lg:grid-cols-[0.72fr_1.28fr]">
          <SectionHeading
            label="Platform design"
            title={
              <>
                Structured like a <AccentText>product system</AccentText>, not a generic health landing page.
              </>
            }
            description="The page now reflects what the app should feel like: restrained, readable, and centered on a few high-value workflows."
          />

          <div className="grid gap-5 md:grid-cols-3">
            {platformCards.map((item) => (
              <article key={item.title} className="feature-panel">
                <div className="feature-index">{item.eyebrow}</div>
                <h3 className="mt-8 text-2xl font-semibold text-white">{item.title}</h3>
                <p className="mt-4 text-base leading-8 text-slate-300">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-16 py-20 md:py-28 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <div className="story-panel">
            <SectionHeading
              label="Why it matters"
              title={
                <>
                  IBD care is lived in the gaps <AccentText>between visits</AccentText>.
                </>
              }
              description="Crohn's disease and ulcerative colitis affect food, energy, symptoms, and routines every day. What usually gets lost is the context connecting those changes over time."
            />

            <div className="mt-8 space-y-4">
              <div className="info-row">
                <CalendarRange className="h-5 w-5 text-[var(--accent-primary)]" />
                Better recall when symptoms need to be discussed clearly at the next appointment.
              </div>
              <div className="info-row">
                <ChartSpline className="h-5 w-5 text-[var(--accent-coral)]" />
                Cleaner signal detection when food reactions or flare patterns are hard to spot manually.
              </div>
              <div className="info-row">
                <ShieldCheck className="h-5 w-5 text-[var(--accent-amber)]" />
                A calmer daily routine that avoids the clutter of oversized wellness dashboards.
              </div>
            </div>
          </div>

          <IBDPrevalenceChart />
        </section>

        <section id="evidence" className="py-20 md:py-28">
          <div className="evidence-panel">
            <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr]">
              <div className="space-y-6">
                <SectionHeading
                  label="Evidence and positioning"
                  title={
                    <>
                      The product direction is <AccentText>research-aware</AccentText> and intentionally narrow.
                    </>
                  }
                  description="This keeps the message credible: a support tool for tracking, reflection, and better care conversations."
                />

                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/39056556/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brand-outline inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition"
                >
                  <BookOpen className="h-4 w-4" />
                  Read the review
                </a>
              </div>

              <div className="grid gap-4">
                {evidenceItems.map((item) => {
                  const Icon = item.icon

                  return (
                    <article key={item.title} className="evidence-card">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                        <Icon className="h-5 w-5 text-[var(--accent-primary)]" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                        <p className="text-base leading-8 text-slate-300">{item.description}</p>
                      </div>
                    </article>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        <section id="workflow" className="py-20 md:py-28">
          <WorkflowShowcase steps={workflowSteps} onJoinWaitlist={() => setIsWaitlistOpen(true)} />
        </section>

        <section id="supporters" className="py-20 md:py-28">
          <div className="support-panel">
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
              <div className="space-y-6">
                <div className="section-kicker">Supporters and momentum</div>
                <h2 className="max-w-2xl text-4xl font-semibold tracking-tight text-white md:text-5xl">
                  Backed by organizations that support early-stage health innovation.
                </h2>
                <p className="max-w-xl text-base leading-8 text-slate-300 md:text-lg">
                  The site keeps the app's dark visual identity, but with more restraint, spacing, and a calmer
                  presentation.
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-[0.9fr_1.1fr]">
                <div className="logo-card">
                  <Image
                    src="/supporters/Dobsonlogo.png"
                    alt="McGill Dobson Centre logo"
                    width={646}
                    height={199}
                    className="h-auto w-full max-w-[220px] object-contain"
                  />
                </div>
                <div className="logo-card">
                  <Image
                    src="/supporters/omsa.png"
                    alt="OMSA logo"
                    width={3402}
                    height={1624}
                    className="h-auto w-full max-w-[220px] object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="py-20 md:py-28">
          <SectionHeading
            label="FAQ"
            title={
              <>
                Short answers for the <AccentText>important questions</AccentText>.
              </>
            }
            description="The page stays direct by keeping explanations clear, short, and easy to scan."
          />

          <div className="mt-12 rounded-[2rem] border border-white/10 bg-[rgba(10,14,25,0.76)] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.24)] md:p-8">
            <Accordion type="single" collapsible className="w-full">
              {faqItems.map((item, index) => (
                <AccordionItem key={item.question} value={`item-${index}`} className="border-b border-white/8">
                  <AccordionTrigger className="py-6 text-left text-lg font-medium text-white hover:no-underline">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 pr-4 text-base leading-8 text-slate-300">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section id="start" className="py-20 md:py-28">
          <div className="cta-panel">
            <div className="mx-auto max-w-3xl text-center">
              <div className="section-kicker mx-auto">Early access</div>
              <h2 className="mt-6 text-4xl font-semibold tracking-tight text-white md:text-6xl">
                Present the product like the app already feels: <AccentText>clean, modern, and credible</AccentText>.
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
                Join the waitlist to receive launch updates and early access details for patients, clinicians, and supporters.
              </p>
              <button
                onClick={() => setIsWaitlistOpen(true)}
                className="brand-button mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition"
              >
                Join the waitlist
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />

      <WaitlistForm isOpen={isWaitlistOpen} onClose={() => setIsWaitlistOpen(false)} />
    </div>
  )
}
