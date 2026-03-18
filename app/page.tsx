"use client"

import { useState, type ReactNode } from "react"
import Image from "next/image"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { IBDPrevalenceChart } from "@/components/ibd-prevalence-chart"
import { SiteFooter } from "@/components/site-footer"
import { WaitlistForm } from "@/components/waitlist-form"
import { WorkflowShowcase, type WorkflowStep } from "@/components/workflow-showcase"
import { ArrowRight, BookOpen, Menu, X } from "lucide-react"

const navItems = [
  { label: "Problem", href: "#problem" },
  { label: "Research", href: "#research" },
  { label: "Approach", href: "#approach" },
  { label: "Supporters", href: "#supporters" },
  { label: "FAQ", href: "#faq" },
  { label: "Install", href: "#install" },
]

const approachItems = [
  {
    title: "Track with less noise",
    description: "A calm daily workflow for symptoms, meals, and energy without turning the app into another source of stress.",
  },
  {
    title: "See patterns clearly",
    description: "Entries build into readable trends so food reactions and flare signals become easier to understand over time.",
  },
  {
    title: "Bring better context to care",
    description: "The goal is a cleaner record for patients and clinicians, especially between appointments when memory starts to fail.",
  },
]

const workflowSteps: WorkflowStep[] = [
  {
    label: "Home dashboard",
    title: "See the day in one place",
    description:
      "Start from a home screen that brings meals, symptoms, and recent insights together so the next action is always obvious.",
    imageSrc: "/app-screens/home-dashboard.png",
    imageAlt: "Home dashboard screen",
    imageWidth: 634,
    imageHeight: 1294,
    imageType: "phone",
  },
  {
    label: "Meal planner",
    title: "Log meals without friction",
    description:
      "Track what you ate, organize entries by meal, and build a food record that is actually usable when symptoms change.",
    imageSrc: "/app-screens/meal-planner.png",
    imageAlt: "Meal planner screen",
    imageWidth: 634,
    imageHeight: 1294,
    imageType: "phone",
  },
  {
    label: "Symptom tracker",
    title: "Capture symptoms with context",
    description:
      "Record bowel movements, notes, and possible triggers in a structured flow so symptom history is more complete and less guess-based.",
    imageSrc: "/app-screens/symptom-tracker.png",
    imageAlt: "Symptom tracker screen",
    imageWidth: 634,
    imageHeight: 1294,
    imageType: "phone",
  },
  {
    label: "Insights",
    title: "Review patterns clearly over time",
    description:
      "Turn daily entries into trend lines and scores that make it easier to spot what is improving, what is drifting, and what deserves attention.",
    imageSrc: "/app-screens/insights.png",
    imageAlt: "Insights screen",
    imageWidth: 634,
    imageHeight: 1294,
    imageType: "phone",
  },
]

const faqItems = [
  {
    question: "Who is this for?",
    answer:
      "MyIBDCompass is for people living with Crohn's disease or ulcerative colitis who want a more reliable way to monitor symptoms and nutrition between appointments.",
  },
  {
    question: "Is this replacing medical care?",
    answer:
      "No. The product is meant to support self-monitoring and better conversations with clinicians, not replace diagnosis or treatment.",
  },
  {
    question: "Why focus on symptoms and food first?",
    answer:
      "Those two areas are highly personal, difficult to remember accurately, and often where patients need the most day-to-day clarity.",
  },
  {
    question: "When can I get access?",
    answer:
      "You can join the waitlist now and receive launch updates as the product moves toward release.",
  },
]

const installItems = [
  {
    title: "iPhone",
    description: "Built for quick daily check-ins and clean weekly review.",
  },
  {
    title: "Android",
    description: "Designed to offer the same calm, consistent workflow on mobile.",
  },
]

function AccentText({ children }: { children: ReactNode }) {
  return <span className="neon-accent">{children}</span>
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
      <div className="eyebrow-label">{label}</div>
      <h2 className="max-w-3xl text-3xl font-semibold tracking-tight text-white md:text-5xl">{title}</h2>
      <p className="max-w-2xl text-base leading-8 text-slate-300 md:text-lg">{description}</p>
    </div>
  )
}

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false)

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-white/8 bg-background/88 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 md:px-6">
          <a href="#problem" className="flex items-center gap-3 text-white">
            <span className="accent-dot h-2.5 w-2.5 rounded-full" />
            <div>
              <div className="text-lg font-semibold tracking-tight">MyIBDCompass</div>
              <div className="text-xs text-slate-500">IBD tracking with more clarity</div>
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
              className="accent-button hidden rounded-full px-5 py-2.5 text-sm font-medium transition lg:inline-flex"
            >
              Join waitlist
            </button>
            <button
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="accent-outline inline-flex rounded-full p-2 transition md:hidden"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-white/8 px-4 py-5 md:hidden">
            <nav className="mx-auto flex max-w-6xl flex-col gap-4">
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
                className="accent-button mt-2 rounded-full px-5 py-3 text-sm font-medium transition"
              >
                Join waitlist
              </button>
            </nav>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-6xl px-4 md:px-6">
        <section id="problem" className="grid gap-16 py-20 md:py-32 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
          <div className="space-y-8">
            <SectionHeading
              label="Problem statement"
              title={
                <>
                  Care that continues <AccentText>between appointments</AccentText>.
                </>
              }
              description="Turn daily symptoms, meals, and patterns into clear insights you and your doctor can actually use."
            />

            <div className="flex flex-col gap-4 sm:flex-row">
              <button
                onClick={() => setIsWaitlistOpen(true)}
                className="accent-button inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition"
              >
                Get started today
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="#research"
                className="accent-outline inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-medium transition"
              >
                Read our research
              </a>
            </div>

            <p className="max-w-xl text-sm leading-7 text-slate-400">
              Built for a calmer daily routine, not another busy health dashboard.
            </p>
          </div>

          <div className="surface-panel p-4 md:p-6">
            <div className="rounded-[28px] border border-white/8 bg-black/10 p-4 md:p-5">
              <Image
                src="/app-screens/happylady.png"
                alt="MyIBDCompass app dashboard"
                width={1294}
                height={634}
                priority
                className="mx-auto h-auto w-full rounded-[28px]"
              />
            </div>
          </div>
        </section>

        <section className="grid gap-14 py-20 md:py-32 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="space-y-8">
            <SectionHeading
              label="What is IBD?"
              title={
                <>
                  A chronic condition with <AccentText>patterns</AccentText> that are easy to miss in real life.
                </>
              }
              description="Crohn's disease and ulcerative colitis can shape how people eat, rest, work, and recover. The difficult part is not just the condition itself. It is the uncertainty between good days, bad days, and everything in between."
            />
          </div>

          <IBDPrevalenceChart />
        </section>

        <section id="research" className="py-20 md:py-32">
          <div className="surface-panel p-8 md:p-12">
            <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr]">
              <div className="space-y-6">
                <SectionHeading
                  label="Our study and research"
                  title={
                    <>
                      Grounded in <AccentText>real review work</AccentText>.
                    </>
                  }
                  description="The product direction is informed by research into how diet is being used in inflammatory bowel disease and where patients still need clearer day-to-day support."
                />

                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/39056556/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="accent-outline inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition"
                >
                  <BookOpen className="h-4 w-4" />
                  Read the review
                </a>
              </div>

              <div className="space-y-6 border-t border-white/8 pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                <p className="text-base leading-8 text-slate-300">
                  Our study work helps shape a product that is practical, evidence-aware, and focused on translating daily life into something more useful for care.
                </p>
                <p className="text-base leading-8 text-slate-300">
                  Instead of generic wellness messaging, the goal is a better system for symptoms, food patterns, and clinical context.
                </p>
                <p className="text-base leading-8 text-slate-300">
                  That is the bridge between research and product design that MyIBDCompass is trying to build.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="approach" className="py-20 md:py-32">
          <SectionHeading
            label="Our approach"
            title={
              <>
                Simple, focused, and built to feel <AccentText>calm</AccentText>.
              </>
            }
            description="The experience is intentionally restrained so the product feels supportive instead of overwhelming."
          />

          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {approachItems.map((item, index) => (
              <div key={item.title} className="space-y-5 border-t border-white/10 pt-6">
                <div className="text-sm text-slate-500">0{index + 1}</div>
                <h3 className="text-2xl font-semibold text-white">{item.title}</h3>
                <p className="text-base leading-8 text-slate-300">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="supporters" className="py-20 md:py-32">
          <p className="text-sm font-medium tracking-[0.18em] text-slate-400 uppercase">
            Supported by McGill Dobson and OMSA.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="flex min-h-[180px] items-center justify-center rounded-[28px] border border-slate-500 bg-white px-8 py-8">
              <Image
                src="/supporters/Dobsonlogo.png"
                alt="McGill Dobson Centre logo"
                width={646}
                height={199}
                className="h-auto w-full max-w-[260px] object-contain"
              />
            </div>

            <div className="flex min-h-[180px] items-center justify-center rounded-[28px] border border-slate-500 bg-white px-8 py-8">
                <Image
                  src="/supporters/omsa.png"
                  alt="OMSA"
                  width={3402}
                  height={1624}
                  className="h-auto w-full max-w-[260px] object-contain"
                />
            </div>
          </div>
        </section>

        <section id="how" className="py-20 md:py-32">
          <WorkflowShowcase steps={workflowSteps} onJoinWaitlist={() => setIsWaitlistOpen(true)} />
        </section>

        <section id="faq" className="py-20 md:py-32">
          <SectionHeading
            label="FAQ"
            title={
              <>
                Clear answers to <AccentText>common questions</AccentText>.
              </>
            }
            description="Kept short so the page feels direct and easy to move through."
          />

          <div className="mt-12 border-t border-white/8">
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

        <section id="start" className="py-20 md:py-32">
          <div className="surface-panel px-6 py-12 text-center md:px-12 md:py-16">
            <div className="mx-auto max-w-3xl">
              <div className="eyebrow-label mx-auto">Get started today</div>
              <h2 className="mt-6 text-4xl font-semibold tracking-tight text-white md:text-5xl">
                Join the waitlist for <AccentText>early access</AccentText>.
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
                A cleaner, calmer way to track life with IBD starts with a simple sign-up.
              </p>
              <button
                onClick={() => setIsWaitlistOpen(true)}
                className="accent-button mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition"
              >
                Join the waitlist
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>

        <section id="install" className="grid gap-16 py-20 md:py-32 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="surface-panel p-6 md:p-8">
            <div className="rounded-[28px] border border-white/8 bg-black/10 p-6">
              <Image
                src="/app-screens/home-dashboard.png"
                alt="MyIBDCompass install preview"
                width={634}
                height={1294}
                className="mx-auto h-auto w-full max-w-[20rem]"
              />
            </div>
          </div>

          <div className="space-y-10">
            <SectionHeading
              label="Install screen"
              title={
                <>
                  A simple finish with a clear path to <AccentText>access</AccentText>.
                </>
              }
              description="The page closes with a quiet install section and a direct next step instead of more noise."
            />

            <div className="space-y-6">
              {installItems.map((item) => (
                <div key={item.title} className="border-b border-white/8 pb-6">
                  <h3 className="text-2xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 max-w-lg text-base leading-8 text-slate-300">{item.description}</p>
                </div>
              ))}
            </div>

            <button
              onClick={() => setIsWaitlistOpen(true)}
              className="accent-button inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition"
            >
              Join the waitlist
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      </main>

      <SiteFooter />

      <WaitlistForm isOpen={isWaitlistOpen} onClose={() => setIsWaitlistOpen(false)} />
    </div>
  )
}
