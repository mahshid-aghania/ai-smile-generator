"use client"

import { useState, useRef } from "react"
import { User, Phone, Mail, ChevronRight, ImageIcon, CheckCircle, Sparkles, ArrowLeft, Camera, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const TREATMENTS = [
  { id: "implants", label: "Dental Implants", desc: "Replace missing teeth permanently", afterImage: "/images/implants-after.jpg" },
  { id: "veneers", label: "Dental Veneers", desc: "Perfect shape, colour & symmetry", afterImage: "/images/veneers-after.jpg" },
  { id: "invisalign", label: "Invisalign", desc: "Straighten teeth discreetly", afterImage: "/images/invisalign-after.jpg" },
  { id: "whitening", label: "Teeth Whitening", desc: "Brighten your smile several shades", afterImage: "/images/whitening-after.jpg" },
  { id: "bonding", label: "Composite Bonding", desc: "Repair chips and gaps naturally", afterImage: "/images/bonding-after.jpg" },
  { id: "makeover", label: "Full Smile Makeover", desc: "Total smile transformation", afterImage: "/images/makeover-after.jpg" },
]

type Step = 1 | 2 | 3 | 4

interface FormData {
  name: string
  phone: string
  email: string
  treatment: string
  photo: File | null
  photoUrl: string
}

export function SmileGenerator() {
  const [step, setStep] = useState<Step>(1)
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    email: "",
    treatment: "",
    photo: null,
    photoUrl: "",
  })
  const [photoPreview, setPhotoPreview] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [isDone, setIsDone] = useState(false)
  const [errors, setErrors] = useState<Partial<Record<keyof FormData | "treatment" | "photo", string>>>({})
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const cameraInputRef = useRef<HTMLInputElement>(null)

  const steps = [
    { n: 1, label: "Your Info" },
    { n: 2, label: "Treatment" },
    { n: 3, label: "Photo" },
    { n: 4, label: "Preview" },
  ]

  function validateStep1() {
    const e: Partial<Record<keyof FormData | "treatment" | "photo", string>> = {}
    if (!formData.name.trim()) e.name = "Full name is required"
    if (!formData.phone.trim()) e.phone = "Phone number is required"
    if (!formData.email.trim()) e.email = "Email address is required"
    else if (!/\S+@\S+\.\S+/.test(formData.email)) e.email = "Enter a valid email"
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function validateStep2() {
    if (!formData.treatment) {
      setErrors({ treatment: "Please select a treatment" })
      return false
    }
    setErrors({})
    return true
  }

  function validateStep3() {
    if (!formData.photoUrl.trim()) {
      setErrors({ photo: "Please take or upload a photo" })
      return false
    }
    setErrors({})
    return true
  }

  async function handleFileUpload(file: File) {
    setIsUploading(true)
    setErrors({})

    try {
      const formDataUpload = new FormData()
      formDataUpload.append('file', file)

      const response = await fetch('/api/upload-photo', {
        method: 'POST',
        body: formDataUpload,
      })

      if (!response.ok) {
        const error = await response.json()
        console.error('[v0] Upload error:', error)
        setErrors({ photo: 'Failed to upload photo. Please try again.' })
        setIsUploading(false)
        return
      }

      const data = await response.json()
      setFormData((p) => ({ ...p, photoUrl: data.url }))
      setPhotoPreview(data.url)
      setIsUploading(false)
    } catch (err) {
      console.error('[v0] Upload error:', err)
      setErrors({ photo: 'Failed to upload photo. Please try again.' })
      setIsUploading(false)
    }
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    handleFileUpload(file)
  }

  const getFilterStyle = (treatment: string) => {
    const filters: Record<string, string> = {
      veneers: 'brightness(1.05) contrast(1.15) saturate(1.1)',
      whitening: 'brightness(1.25) contrast(1.2) saturate(0.95)',
      implants: 'brightness(1.1) contrast(1.12) saturate(1.05)',
      invisalign: 'brightness(1.08) contrast(1.1) saturate(1.08)',
      bonding: 'brightness(1.12) contrast(1.18) saturate(1.05)',
      makeover: 'brightness(1.2) contrast(1.25) saturate(1.15) hue-rotate(-2deg)',
    }
    return filters[treatment] || filters.makeover
  }

  async function handleNext() {
    if (step === 1 && !validateStep1()) return
    if (step === 2 && !validateStep2()) return
    if (step === 3 && !validateStep3()) return
    
    if (step === 3) {
      setStep(4)
      setIsGenerating(true)
      
      // Brief animation delay for nice UX
      setTimeout(() => {
        setIsGenerating(false)
        setIsDone(true)
      }, 1200)
      return
    }
    
    setStep((prev) => (prev + 1) as Step)
  }

  const selectedTreatment = TREATMENTS.find((t) => t.id === formData.treatment)

  return (
    <section id="generator" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12">
          <span className="text-primary text-sm font-medium tracking-widest uppercase">AI Smile Generator</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mt-3 mb-4 text-balance">
            Design Your Dream Smile
          </h2>
          <p className="text-muted-foreground leading-relaxed max-w-xl mx-auto">
            Follow the simple steps below to generate your personalized smile preview — no commitment required.
          </p>
        </div>

        {/* Stepper */}
        <div className="flex items-center justify-center mb-10 gap-0">
          {steps.map((s, i) => (
            <div key={s.n} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    "w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all duration-300",
                    step > s.n
                      ? "bg-primary border-primary text-primary-foreground"
                      : step === s.n
                      ? "bg-primary/20 border-primary text-primary"
                      : "bg-card border-border text-muted-foreground"
                  )}
                >
                  {step > s.n ? <CheckCircle className="w-5 h-5" /> : s.n}
                </div>
                <span
                  className={cn(
                    "text-xs mt-1 font-medium hidden sm:block",
                    step === s.n ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  {s.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div
                  className={cn(
                    "w-16 sm:w-24 h-0.5 mx-1 transition-all duration-300",
                    step > s.n ? "bg-primary" : "bg-border"
                  )}
                />
              )}
            </div>
          ))}
        </div>

        {/* Card */}
        <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-xl shadow-black/20">
          {/* Step 1 — Contact Info */}
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-1">Your Information</h3>
                <p className="text-sm text-muted-foreground">Share your details so we can send you the full results.</p>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Jane Smith"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData((p) => ({ ...p, name: e.target.value }))
                        setErrors((p) => ({ ...p, name: undefined }))
                      }}
                      className={cn(
                        "w-full pl-10 pr-4 py-3 bg-input border rounded-lg text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors text-sm",
                        errors.name ? "border-destructive" : "border-border"
                      )}
                    />
                  </div>
                  {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      type="tel"
                      placeholder="(905) 555-0100"
                      value={formData.phone}
                      onChange={(e) => {
                        setFormData((p) => ({ ...p, phone: e.target.value }))
                        setErrors((p) => ({ ...p, phone: undefined }))
                      }}
                      className={cn(
                        "w-full pl-10 pr-4 py-3 bg-input border rounded-lg text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors text-sm",
                        errors.phone ? "border-destructive" : "border-border"
                      )}
                    />
                  </div>
                  {errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone}</p>}
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      type="email"
                      placeholder="jane@example.com"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData((p) => ({ ...p, email: e.target.value }))
                        setErrors((p) => ({ ...p, email: undefined }))
                      }}
                      className={cn(
                        "w-full pl-10 pr-4 py-3 bg-input border rounded-lg text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors text-sm",
                        errors.email ? "border-destructive" : "border-border"
                      )}
                    />
                  </div>
                  {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
                </div>
              </div>
            </div>
          )}

          {/* Step 2 — Treatment */}
          {step === 2 && (
            <div className="space-y-5">
              <div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-1">Choose Your Treatment</h3>
                <p className="text-sm text-muted-foreground">Select the treatment you&apos;re most interested in.</p>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {TREATMENTS.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => {
                      setFormData((p) => ({ ...p, treatment: t.id }))
                      setErrors((p) => ({ ...p, treatment: undefined }))
                    }}
                    className={cn(
                      "text-left px-4 py-4 rounded-xl border-2 transition-all duration-200",
                      formData.treatment === t.id
                        ? "border-primary bg-primary/10 text-foreground"
                        : "border-border bg-background/40 hover:border-primary/50 text-muted-foreground"
                    )}
                  >
                    <p className={cn("font-semibold text-sm", formData.treatment === t.id ? "text-primary" : "text-foreground")}>
                      {t.label}
                    </p>
                    <p className="text-xs mt-0.5 leading-relaxed">{t.desc}</p>
                  </button>
                ))}
              </div>
              {errors.treatment && <p className="text-xs text-destructive">{errors.treatment}</p>}
            </div>
          )}

          {/* Step 3 — Photo */}
          {step === 3 && (
            <div className="space-y-5">
              <div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-1">Take or Upload Your Photo</h3>
                <p className="text-sm text-muted-foreground">For best results, use a clear front-facing photo showing your teeth.</p>
              </div>
              
              {/* Hidden file inputs */}
              <input
                ref={cameraInputRef}
                type="file"
                accept="image/*"
                capture="user"
                className="hidden"
                onChange={handleFileChange}
              />
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
              />

              {isUploading ? (
                <div className="flex flex-col items-center justify-center py-12 gap-4">
                  <div className="relative w-12 h-12">
                    <div className="absolute inset-0 rounded-full border-4 border-primary/20" />
                    <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                  </div>
                  <p className="text-sm text-muted-foreground">Uploading photo...</p>
                </div>
              ) : photoPreview ? (
                <div className="space-y-4">
                  <div className="border-2 border-primary/30 rounded-2xl p-6 bg-primary/5">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium mb-3 text-center">Your Photo</p>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photoPreview}
                      alt="Photo preview"
                      className="w-48 h-48 object-cover rounded-xl mx-auto border border-primary/30"
                      onError={() => {
                        setPhotoPreview(null)
                        setFormData((p) => ({ ...p, photoUrl: '' }))
                      }}
                    />
                  </div>
                  <button
                    onClick={() => {
                      setPhotoPreview(null)
                      setFormData((p) => ({ ...p, photoUrl: '' }))
                    }}
                    className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
                  >
                    Take or upload a different photo
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => cameraInputRef.current?.click()}
                    className="flex flex-col items-center justify-center gap-3 p-8 rounded-2xl border-2 border-dashed border-border bg-background/40 hover:border-primary/60 hover:bg-primary/5 transition-all duration-200 group"
                  >
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Camera className="w-7 h-7 text-primary" />
                    </div>
                    <div className="text-center">
                      <p className="font-semibold text-foreground text-sm">Take Photo</p>
                      <p className="text-xs text-muted-foreground mt-1">Use your camera</p>
                    </div>
                  </button>
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="flex flex-col items-center justify-center gap-3 p-8 rounded-2xl border-2 border-dashed border-border bg-background/40 hover:border-primary/60 hover:bg-primary/5 transition-all duration-200 group"
                  >
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Upload className="w-7 h-7 text-primary" />
                    </div>
                    <div className="text-center">
                      <p className="font-semibold text-foreground text-sm">Upload Photo</p>
                      <p className="text-xs text-muted-foreground mt-1">From your device</p>
                    </div>
                  </button>
                </div>
              )}

              {errors.photo && <p className="text-xs text-destructive text-center">{errors.photo}</p>}

              <div className="p-4 rounded-xl bg-secondary border border-border">
                <p className="text-xs text-muted-foreground leading-relaxed">
                  <span className="text-gold font-medium">Tip:</span> For the best AI preview, smile naturally and make sure your teeth are visible. Good lighting helps too!
                </p>
              </div>

            </div>
          )}

          {/* Step 4 — Result */}
          {step === 4 && (
            <div className="space-y-6">
              <div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-1">Your Smile Preview</h3>
                <p className="text-sm text-muted-foreground">
                  AI-generated preview for{" "}
                  <span className="text-primary font-medium">{selectedTreatment?.label}</span>
                </p>
              </div>
              {isGenerating ? (
                <div className="flex flex-col items-center justify-center py-16 gap-4">
                  <div className="relative w-16 h-16">
                    <div className="absolute inset-0 rounded-full border-4 border-primary/20" />
                    <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                  </div>
                  <div className="text-center space-y-1">
                    <p className="font-semibold text-foreground">Generating your smile preview…</p>
                    <p className="text-sm text-muted-foreground">Our AI is analyzing your photo</p>
                  </div>
                </div>
              ) : isDone ? (
                <div className="space-y-5">
                  <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary/10 border border-primary/30">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <p className="text-sm text-primary font-medium">Your smile preview is ready!</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium text-center">Before</p>
                      <div className="rounded-xl overflow-hidden border border-border aspect-square bg-muted flex items-center justify-center">
                        {formData.photoUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={formData.photoUrl} alt="Before" className="w-full h-full object-cover" />
                        ) : (
                          <ImageIcon className="w-10 h-10 text-muted-foreground" />
                        )}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs text-primary uppercase tracking-wider font-medium text-center">After</p>
                      <div className="rounded-xl overflow-hidden border border-primary/30 aspect-square bg-primary/5 flex items-center justify-center">
                        {photoPreview ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={photoPreview}
                            alt="Transformed smile"
                            className="w-full h-full object-cover"
                            style={{ filter: getFilterStyle(formData.treatment) }}
                          />
                        ) : (
                          <ImageIcon className="w-10 h-10 text-muted-foreground" />
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-secondary border border-border">
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      <span className="text-gold font-medium">Disclaimer:</span> This preview is for educational and visualization purposes only.
                      Actual results vary by patient and require a dental consultation.
                    </p>
                  </div>
                  <Button
                    size="lg"
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-lg shadow-primary/25"
                  >
                    Book Your Free Consultation
                  </Button>
                </div>
              ) : null}
            </div>
          )}

          {/* Navigation buttons */}
          {step !== 4 && (
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
              <Button
                variant="ghost"
                onClick={() => setStep((prev) => (prev - 1) as Step)}
                disabled={step === 1}
                className="text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <Button
                onClick={handleNext}
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 shadow-lg shadow-primary/25"
              >
                {step === 3 ? (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Generate Preview
                  </>
                ) : (
                  <>
                    Continue
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
