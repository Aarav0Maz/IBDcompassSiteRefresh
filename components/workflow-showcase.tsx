"use client"

import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

export interface WorkflowStep {
  label: string
  title: string
  description: string
  imageSrc: string
  imageAlt: string
  imageWidth: number
  imageHeight: number
  imageType: "phone" | "wide"
}

interface WorkflowShowcaseProps {
  steps: WorkflowStep[]
  onJoinWaitlist: () => void
}

export function WorkflowShowcase({ steps, onJoinWaitlist }: WorkflowShowcaseProps) {
  return (
    <div className="grid gap-10 xl:grid-cols-[0.76fr_1.24fr] xl:gap-12">
      <div className="py-8 xl:sticky xl:top-20 xl:self-start">
        <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(18,24,40,0.92),rgba(8,12,22,0.92))] px-5 pt-8 pb-8 shadow-[0_24px_80px_rgba(0,0,0,0.24)] md:px-6 md:pt-8 md:pb-8">
          <p className="section-kicker">Workflow view</p>
          <h2 className="mt-4 max-w-md text-[2.65rem] font-semibold tracking-tight text-white md:text-[2.65rem]">
            A four-step product flow that stays readable.
          </h2>
          <p className="mt-3 max-w-md text-sm leading-6 text-slate-300 md:text-[0.95rem]">
            The layout moves from fast logging to long-term review in a way that feels focused and easy to follow.
          </p>

          <div className="mt-4 space-y-2">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="flex items-start gap-3 rounded-[1.2rem] border border-white/8 bg-white/4 px-3.5 py-2.5"
              >
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[rgba(137,130,255,0.28)] bg-[rgba(100,91,255,0.12)] text-sm font-semibold text-white">
                  0{index + 1}
                </div>
                <div className="min-w-0">
                  <div className="text-[1.02rem] font-medium leading-6 text-white">{step.label}</div>
                  <div className="text-sm leading-5 text-slate-400">{step.title}</div>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={onJoinWaitlist}
            className="brand-button mt-4 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition"
          >
            Join waitlist
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(18,24,40,0.92),rgba(8,12,22,0.92))] p-4 shadow-[0_24px_80px_rgba(0,0,0,0.24)] md:p-6">
        <div className="rounded-[1.7rem] border border-white/8 bg-[rgba(255,255,255,0.03)] px-5 md:px-8">
          {steps.map((step, index) => (
            <article
              key={step.title}
              className={cn(
                "grid gap-10 py-12 md:gap-12 md:py-16 lg:min-h-[72vh] lg:grid-cols-[0.92fr_0.8fr] lg:items-center",
                index !== 0 && "border-t border-white/8",
              )}
            >
              <div className="order-1">
                <div className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                  Step 0{index + 1} · {step.label}
                </div>
                <h3 className="mt-4 max-w-lg text-3xl font-semibold tracking-tight text-white md:text-4xl">
                  {step.title}
                </h3>
                <p className="mt-5 max-w-lg text-lg leading-8 text-slate-300">{step.description}</p>
              </div>

              <div className="order-2 flex justify-center lg:justify-end">
                <div className="w-full max-w-[19rem] rounded-[2.6rem] border border-white/10 bg-[#090d18] p-3 shadow-[0_30px_80px_rgba(0,0,0,0.34)]">
                  <div className="rounded-[2.1rem] border border-white/6 bg-black/30 p-2">
                    <Image
                      src={step.imageSrc}
                      alt={step.imageAlt}
                      width={step.imageWidth}
                      height={step.imageHeight}
                      className="h-auto w-full rounded-[1.7rem]"
                    />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
