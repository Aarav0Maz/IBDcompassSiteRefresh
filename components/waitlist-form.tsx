"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"

interface WaitlistFormProps {
  isOpen: boolean
  onClose: () => void
}

export function WaitlistForm({ isOpen, onClose }: WaitlistFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: ""
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("submitting")
    setErrorMessage("")
    
    try {
      const response = await fetch("https://formspree.io/f/xeorwkgl", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          role: formData.role,
          _subject: `New Waitlist Sign-up: ${formData.role} - ${formData.name}`
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setStatus("success")
        setTimeout(() => {
          onClose()
          setStatus("idle")
          setFormData({ name: "", email: "", role: "" })
        }, 2000)
      } else {
        throw new Error(data.error || "Form submission failed")
      }
    } catch (error) {
      console.error("Error submitting form:", error)
      setStatus("error")
      setErrorMessage(error instanceof Error ? error.message : "Failed to submit form")
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="overflow-hidden border-white/10 bg-[rgba(8,12,22,0.96)] text-white shadow-[0_24px_60px_rgba(0,0,0,0.3)] backdrop-blur-xl sm:max-w-[460px]">
        <div
          className="absolute inset-x-0 top-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, rgba(100, 91, 255, 0.52), transparent)" }}
        />
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-semibold text-white">Join the Waitlist</DialogTitle>
          <DialogDescription className="text-center text-slate-400">
            Get launch updates and early access news for MyIBDCompass.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-slate-200">Name</Label>
            <Input
              id="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="w-full border-white/10 bg-white/5 text-white placeholder:text-slate-500"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email" className="text-slate-200">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              className="w-full border-white/10 bg-white/5 text-white placeholder:text-slate-500"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="role" className="text-slate-200">Role</Label>
            <Select value={formData.role} onValueChange={(value) => setFormData({ ...formData, role: value })} required>
              <SelectTrigger id="role" className="w-full border-white/10 bg-white/5 text-white">
                <SelectValue placeholder="Select your role" />
              </SelectTrigger>
              <SelectContent className="border-white/10 bg-[#0c1322] text-white">
                <SelectItem value="patient">Patient</SelectItem>
                <SelectItem value="clinician">Clinician</SelectItem>
                <SelectItem value="sponsor">Sponsor</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {status === "error" && (
            <div className="mb-4 rounded-2xl border border-red-400/20 bg-red-500/10 p-3 text-sm text-red-200">
              {errorMessage || "Something went wrong. Please try again."}
            </div>
          )}
          {status === "success" && (
            <div className="mb-4 rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-3 text-sm text-emerald-200">
              Thanks for joining! We'll keep you updated about the launch.
            </div>
          )}
          <Button
            type="submit"
            className={`w-full transition-all duration-200 ${
              status === "success"
                ? "bg-emerald-500 hover:bg-emerald-400 text-white"
                : "!border !border-[rgba(137,130,255,0.4)] !bg-[linear-gradient(135deg,rgba(100,91,255,0.96),rgba(130,124,255,0.92))] !text-white !shadow-[0_18px_40px_rgba(100,91,255,0.24)] hover:!bg-[linear-gradient(135deg,rgba(112,104,255,1),rgba(145,140,255,0.96))]"
            }`}
            disabled={status === "submitting" || status === "success"}
          >
            {status === "submitting" ? (
              <div className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Joining...
              </div>
            ) : status === "success" ? (
              <div className="flex items-center gap-2">
                <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Joined Successfully!
              </div>
            ) : (
              "Join Waitlist"
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
