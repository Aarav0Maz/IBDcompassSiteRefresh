"use client"

import { Bar, BarChart, CartesianGrid, Legend, XAxis, YAxis } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"

const ibdData = [
  { age: "10-19", IBD: 13, CD: 5, UC: 8, IBDU: 0 },
  { age: "20-29", IBD: 33, CD: 18, UC: 12, IBDU: 3 },
  { age: "30-39", IBD: 40, CD: 15, UC: 19, IBDU: 6 },
  { age: "40-49", IBD: 29, CD: 9, UC: 16, IBDU: 4 },
  { age: "50-59", IBD: 22, CD: 10, UC: 10, IBDU: 2 },
  { age: "60-69", IBD: 24, CD: 8, UC: 12, IBDU: 4 },
  { age: "70+", IBD: 14, CD: 5, UC: 5, IBDU: 4 },
]

const COLORS = {
  IBD: "#645BFF",
  CD: "#FF7A7A",
  UC: "#9FD4FF",
  IBDU: "#FFCA57",
} as const

const chartConfig = {
  IBD: {
    label: "IBD (All Types)",
    color: COLORS.IBD,
  },
  CD: {
    label: "Crohn's Disease",
    color: COLORS.CD,
  },
  UC: {
    label: "Ulcerative Colitis",
    color: COLORS.UC,
  },
  IBDU: {
    label: "IBD Unclassified",
    color: COLORS.IBDU,
  },
} satisfies ChartConfig

export function IBDPrevalenceChart() {
  return (
    <div className="surface-panel p-6 md:p-8">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-medium text-slate-300">IBD prevalence by age group</p>
        <p className="text-sm text-slate-500">Study-based view</p>
      </div>

      <div className="mt-8 rounded-[28px] border border-white/8 bg-[rgba(255,255,255,0.03)] p-4">
        <ChartContainer config={chartConfig} className="h-[350px] w-full aspect-auto">
          <BarChart data={ibdData} margin={{ top: 20, right: 30, left: 12, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis
              dataKey="age"
              stroke="#7f8aa3"
              tick={{ fill: "#93a0bc", fontSize: 12 }}
              axisLine={{ stroke: "rgba(255,255,255,0.2)" }}
              label={{
                value: "Age Group (Years)",
                position: "bottom",
                offset: 5,
                fill: "#93a0bc",
                fontSize: 12,
              }}
            />
            <YAxis
              stroke="#7f8aa3"
              tick={{ fill: "#93a0bc", fontSize: 12 }}
              axisLine={{ stroke: "rgba(255,255,255,0.2)" }}
              label={{
                value: "Patients (n)",
                angle: -90,
                position: "insideLeft",
                fill: "#93a0bc",
                fontSize: 12,
              }}
            />
            <ChartTooltip content={<ChartTooltipContent />} cursor={{ fill: "rgba(255,255,255,0.05)" }} />
            <Legend
              wrapperStyle={{ paddingTop: "20px" }}
              formatter={(value) => <span style={{ color: "#d6ddf5", fontSize: "12px" }}>{value}</span>}
            />
            <Bar dataKey="IBD" fill={COLORS.IBD} name="IBD" radius={[2, 2, 0, 0]} />
            <Bar dataKey="CD" fill={COLORS.CD} name="Crohn's Disease" radius={[2, 2, 0, 0]} />
            <Bar dataKey="UC" fill={COLORS.UC} name="Ulcerative Colitis" radius={[2, 2, 0, 0]} />
            <Bar dataKey="IBDU" fill={COLORS.IBDU} name="IBD Unclassified" radius={[2, 2, 0, 0]} />
          </BarChart>
        </ChartContainer>
      </div>

      <div className="mt-6 flex flex-col gap-3 text-sm leading-7 text-slate-300 md:flex-row md:items-start md:justify-between">
        <p className="max-w-md">
          This view compares total IBD prevalence with Crohn&apos;s disease, ulcerative colitis, and IBD
          unclassified across age groups.
        </p>
        <p className="max-w-xs text-slate-400">
          The distribution is strongest in early to mid-adulthood, then narrows across older age bands.
        </p>
      </div>
    </div>
  )
}
