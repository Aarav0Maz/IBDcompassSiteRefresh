"use client"

import Image from "next/image"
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
    <div className="grid gap-10 xl:grid-cols-[0.72fr_1.28fr] xl:gap-12">
      <div className="xl:sticky xl:top-28 xl:self-start">
        <p className="text-sm font-medium uppercase tracking-[0.22em] text-slate-500">How it works</p>
        <h2 className="mt-6 max-w-md text-4xl font-semibold tracking-tight text-white md:text-5xl">
          A short workflow that stays readable.
        </h2>
        <p className="mt-6 max-w-md text-lg leading-8 text-slate-300">
          Move from a quick daily check-in to clearer long-term pattern review without splitting your routine across
          disconnected tools.
        </p>
        <button
          onClick={onJoinWaitlist}
          className="accent-button mt-10 inline-flex rounded-full px-8 py-4 text-base font-medium transition"
        >
          Join waitlist
        </button>
      </div>

      <div className="surface-panel overflow-hidden p-4 md:p-6">
        <div className="rounded-[30px] border border-white/8 bg-black/10 px-5 md:px-8">
          {steps.map((step, index) => (
            <article
              key={step.title}
              className={cn(
                "grid gap-10 py-12 md:gap-12 md:py-16 lg:min-h-[78vh] lg:grid-cols-[0.88fr_0.82fr] lg:items-center",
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
                <div className="w-full max-w-[18.5rem] rounded-[2.5rem] border border-white/10 bg-[#0d1318] p-3 shadow-[0_30px_80px_rgba(0,0,0,0.34)]">
                  <div className="rounded-[2rem] border border-white/6 bg-black p-2">
                    <Image
                      src={step.imageSrc}
                      alt={step.imageAlt}
                      width={step.imageWidth}
                      height={step.imageHeight}
                      className="h-auto w-full rounded-[1.6rem]"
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
