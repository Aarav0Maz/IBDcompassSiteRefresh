import Image from "next/image"
import { ArrowRight, BookOpen, CircleHelp, Download, type LucideIcon } from "lucide-react"

type FooterLink = {
  label: string
  href: string
  external?: boolean
}

type FooterGroup = {
  title: string
  links: FooterLink[]
}

type QuickAction = {
  label: string
  href: string
  icon: LucideIcon
}

const quickActions: QuickAction[] = [
  { label: "Research", href: "#research", icon: BookOpen },
  { label: "FAQ", href: "#faq", icon: CircleHelp },
  { label: "Install", href: "#install", icon: Download },
  { label: "Waitlist", href: "#start", icon: ArrowRight },
]

const footerGroups: FooterGroup[] = [
  {
    title: "For Patients",
    links: [
      { label: "The problem", href: "#problem" },
      { label: "Our approach", href: "#approach" },
      { label: "How it works", href: "#how" },
    ],
  },
  {
    title: "Research & Evidence",
    links: [
      { label: "Research overview", href: "#research" },
      { label: "Read the review", href: "https://pubmed.ncbi.nlm.nih.gov/39056556/", external: true },
      { label: "Common questions", href: "#faq" },
    ],
  },
  {
    title: "Product",
    links: [
      { label: "Workflow showcase", href: "#how" },
      { label: "Install preview", href: "#install" },
      { label: "Join waitlist", href: "#start" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "Supporters", href: "#supporters" },
      { label: "MyIBDCompass on X", href: "https://x.com/myibdcompass", external: true },
      { label: "myibdcompass.ca", href: "https://myibdcompass.ca", external: true },
    ],
  },
]

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-16 border-t border-[rgba(212,127,83,0.18)] bg-[radial-gradient(circle_at_top_left,rgba(212,127,83,0.22),transparent_32%),linear-gradient(180deg,#25130d_0%,#160e0d_42%,#0d1417_100%)] text-white">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
        <div className="grid gap-14 lg:grid-cols-[0.95fr_2.05fr] lg:gap-16">
          <div className="space-y-8">
            <div className="space-y-4">
              <a href="#problem" className="inline-flex items-center gap-3 text-white">
                <span className="accent-dot h-3 w-3 rounded-full" />
                <span className="text-4xl font-semibold tracking-tight md:text-5xl">MyIBDCompass</span>
              </a>
              <p className="max-w-sm text-base leading-7 text-white/72">
                A calmer tracking platform for symptoms, meals, and patterns between appointments.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {quickActions.map((action) => {
                const Icon = action.icon

                return (
                  <a
                    key={action.label}
                    href={action.href}
                    className="inline-flex items-center gap-2 rounded-full border border-[rgba(221,161,127,0.26)] bg-[rgba(212,127,83,0.1)] px-4 py-2.5 text-sm font-medium text-[rgba(244,219,204,0.92)] transition hover:bg-[rgba(212,127,83,0.16)] hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                    {action.label}
                  </a>
                )
              })}
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {footerGroups.map((group) => (
              <div key={group.title} className="space-y-4">
                <h3 className="text-lg font-semibold text-white">{group.title}</h3>
                <div className="space-y-3">
                  {group.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="block text-base text-white/72 transition hover:text-white"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-8 border-t border-[rgba(221,161,127,0.18)] pt-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <div className="rounded-[28px] border border-[rgba(221,161,127,0.22)] bg-[rgba(212,127,83,0.08)] p-6">
            <div className="text-sm uppercase tracking-[0.18em] text-[rgba(244,219,204,0.52)]">Supported by</div>
            <div className="mt-5 flex items-center gap-4">
              <div className="rounded-[20px] bg-white px-4 py-3">
                <Image
                  src="/supporters/omsa.png"
                  alt="OMSA logo"
                  width={1256}
                  height={1160}
                  className="h-12 w-auto object-contain"
                />
              </div>
              <div>
                <div className="text-xl font-semibold text-white">McGill Dobson</div>
                <div className="text-sm text-white/62">Early support for a more practical IBD care workflow.</div>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-sm uppercase tracking-[0.18em] text-[rgba(244,219,204,0.52)]">Disclaimer</div>
            <p className="max-w-3xl text-sm leading-7 text-[rgba(255,241,232,0.74)] md:text-base">
              MyIBDCompass is designed to help people log symptoms, meals, and day-to-day patterns more clearly. It
              does not provide diagnosis, treatment, or emergency medical advice, and it should not replace care from a
              qualified clinician. Medication changes, diet changes, or treatment decisions should always be made with
              professional medical guidance.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-[rgba(221,161,127,0.18)] pt-6 text-sm text-[rgba(255,233,220,0.62)] md:flex-row md:items-center md:justify-between">
          <p>© {year} MyIBDCompass</p>
          <div className="flex flex-wrap gap-x-3 gap-y-2">
            <span>Research-informed</span>
            <span className="text-[rgba(221,161,127,0.28)]">•</span>
            <span>Not medical advice</span>
            <span className="text-[rgba(221,161,127,0.28)]">•</span>
            <span>Built for early access</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
