import Image from "next/image"
import { ArrowRight, BookOpen, CircleHelp, LayoutTemplate, type LucideIcon } from "lucide-react"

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
  { label: "Platform", href: "#platform", icon: LayoutTemplate },
  { label: "Evidence", href: "#evidence", icon: BookOpen },
  { label: "FAQ", href: "#faq", icon: CircleHelp },
  { label: "Waitlist", href: "#start", icon: ArrowRight },
]

const footerGroups: FooterGroup[] = [
  {
    title: "Product",
    links: [
      { label: "Platform overview", href: "#platform" },
      { label: "Workflow showcase", href: "#workflow" },
      { label: "Early access", href: "#start" },
    ],
  },
  {
    title: "Evidence",
    links: [
      { label: "Research section", href: "#evidence" },
      { label: "Read the review", href: "https://pubmed.ncbi.nlm.nih.gov/39056556/", external: true },
      { label: "Common questions", href: "#faq" },
    ],
  },
  {
    title: "Support",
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
    <footer className="mt-16 border-t border-white/8 bg-[linear-gradient(180deg,#090d18_0%,#060912_100%)] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div className="space-y-8">
            <div className="space-y-4">
              <a href="#top" className="inline-flex items-center gap-3 text-white">
                <Image src="/Logo.png" alt="MyIBDCompass logo" width={48} height={47} className="h-auto w-12 shrink-0" />
                <span className="text-3xl font-semibold tracking-tight md:text-4xl">MyIBDCompass</span>
              </a>
              <p className="max-w-sm text-base leading-7 text-white/70">
                A more professional IBD tracking experience for symptoms, meals, and the patterns that matter between
                appointments.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {quickActions.map((action) => {
                const Icon = action.icon

                return (
                  <a
                    key={action.label}
                    href={action.href}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/4 px-4 py-2.5 text-sm font-medium text-[#dfe6ff] transition hover:border-[rgba(137,130,255,0.35)] hover:bg-[rgba(100,91,255,0.1)] hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                    {action.label}
                  </a>
                )
              })}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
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
                      className="block text-base text-white/68 transition hover:text-white"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-8 border-t border-white/8 pt-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="w-fit max-w-full rounded-[1.8rem] border border-white/10 bg-white/4 p-6">
            <div className="text-sm uppercase tracking-[0.18em] text-white/45">Supported by</div>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <div className="rounded-[1.25rem] bg-white px-4 py-3">
                <Image
                  src="/supporters/omsa.png"
                  alt="OMSA logo"
                  width={1256}
                  height={1160}
                  className="h-12 w-auto object-contain"
                />
              </div>
              <div className="rounded-[1.25rem] bg-white px-4 py-3">
                <Image
                  src="/supporters/Dobsonlogo.png"
                  alt="McGill Dobson Centre logo"
                  width={646}
                  height={199}
                  className="h-12 w-auto object-contain"
                />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-sm uppercase tracking-[0.18em] text-white/45">Disclaimer</div>
            <p className="max-w-3xl text-sm leading-7 text-white/70 md:text-base">
              MyIBDCompass is designed to help people log symptoms, meals, and day-to-day patterns more clearly. It
              does not provide diagnosis, treatment, or emergency medical advice, and it should not replace care from a
              qualified clinician.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/8 pt-6 text-sm text-white/48 md:flex-row md:items-center md:justify-between">
          <p>© {year} MyIBDCompass</p>
          <div className="flex flex-wrap gap-x-3 gap-y-2">
            <span>Research-informed</span>
            <span className="text-white/20">•</span>
            <span>Not medical advice</span>
            <span className="text-white/20">•</span>
            <span>Built for early access</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
