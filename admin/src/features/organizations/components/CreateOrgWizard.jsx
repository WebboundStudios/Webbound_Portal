import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import { organizationSchema } from '@/schemas/org.schema'
import { useCreateOrganization } from '@/hooks/useOrganizations'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select'
import {
  Building2,
  Globe,
  CreditCard,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  HardDrive,
  Cpu,
  Link as LinkIcon,
  GitBranch,
  Shield,
} from 'lucide-react'

export function CreateOrgWizard() {
  const navigate = useNavigate()
  const createOrgMutation = useCreateOrganization()
  const [currentStep, setCurrentStep] = useState(1)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(organizationSchema),
    defaultValues: {
      name: '',
      slug: '',
      email: '',
      phone: '',
      primaryContactName: '',
      websiteUrl: '',
      stagingUrl: '',
      businessType: 'portfolio',
      cmsType: 'sanity',
      cmsStudioUrl: '',
      sanityProjectId: '',
      sanityDataset: 'production',
      hostingProvider: 'vercel',
      repoUrl: '',
      plan: 'growth',
      status: 'active',
      monthlyRate: 2999,
      billingCycle: 'monthly',
      notes: '',
    },
  })

  const formValues = watch()

  // Auto-generate slug and default CMS studio link when name changes
  const handleNameChange = (e) => {
    const val = e.target.value
    setValue('name', val)
    const generatedSlug = val
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
    setValue('slug', generatedSlug)
    if (!formValues.cmsStudioUrl && formValues.cmsType === 'sanity') {
      setValue('cmsStudioUrl', `https://${generatedSlug}.sanity.studio`)
    }
  }

  const validateStep = async (step) => {
    if (step === 1) {
      return await trigger(['name', 'slug', 'primaryContactName', 'email', 'phone'])
    }
    if (step === 2) {
      return await trigger([
        'businessType',
        'websiteUrl',
        'stagingUrl',
        'cmsType',
        'cmsStudioUrl',
        'sanityProjectId',
        'sanityDataset',
        'hostingProvider',
        'repoUrl',
      ])
    }
    if (step === 3) {
      return await trigger(['plan', 'monthlyRate', 'billingCycle'])
    }
    return true
  }

  const handleNext = async () => {
    const isValid = await validateStep(currentStep)
    if (isValid) {
      setCurrentStep((prev) => Math.min(prev + 1, 4))
    }
  }

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1))
  }

  const onSubmit = async (data) => {
    try {
      const created = await createOrgMutation.mutateAsync(data)
      navigate(`/organizations/${created.id}`)
    } catch (err) {
      console.error('Failed to create organization:', err)
    }
  }

  const steps = [
    { num: 1, label: 'Business Profile', icon: Building2 },
    { num: 2, label: 'Website, CMS & Hosting', icon: Globe },
    { num: 3, label: 'Plan & Retainer', icon: CreditCard },
    { num: 4, label: 'Review & Launch', icon: CheckCircle2 },
  ]

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Step Indicator Header */}
      <div className="grid grid-cols-4 gap-2">
        {steps.map((s) => {
          const isActive = currentStep === s.num
          const isCompleted = currentStep > s.num
          return (
            <div
              key={s.num}
              className={`p-3 rounded-xl border text-xs transition-all flex items-center gap-2.5 ${
                isActive
                  ? 'bg-accent-subtle/50 border-accent/40 text-text-primary'
                  : isCompleted
                  ? 'bg-success-subtle border-success/30 text-success'
                  : 'bg-surface border-border text-text-tertiary'
              }`}
            >
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                  isActive
                    ? 'bg-accent text-white'
                    : isCompleted
                    ? 'bg-success text-white'
                    : 'bg-surface-overlay text-text-tertiary'
                }`}
              >
                {isCompleted ? <CheckCircle2 className="w-3.5 h-3.5" /> : s.num}
              </div>
              <span className="font-semibold truncate hidden sm:inline">{s.label}</span>
            </div>
          )
        })}
      </div>

      {/* Main Wizard Form Card */}
      <div className="rounded-xl border border-border bg-surface p-6 shadow-xs space-y-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* STEP 1: BUSINESS PROFILE */}
          {currentStep === 1 && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="border-b border-border pb-3">
                <h2 className="text-base font-bold text-text-primary">Client Business Profile</h2>
                <p className="text-xs text-text-secondary">
                  Enter the primary organization details and authorized owner contact info.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-xs font-medium text-text-secondary">Organization Business Name</label>
                  <Input
                    placeholder="e.g. Aura Architecture Studio"
                    {...register('name')}
                    onChange={handleNameChange}
                    className="bg-surface"
                  />
                  {errors.name && <p className="text-[11px] text-destructive">{errors.name.message}</p>}
                </div>

                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-xs font-medium text-text-secondary">Tenant URL Slug</label>
                  <Input placeholder="e.g. aura-architecture" {...register('slug')} className="font-mono bg-surface" />
                  <p className="text-[10px] text-text-tertiary font-mono">
                    Unique identifier used for multi-tenant Firestore documents and portal routing.
                  </p>
                  {errors.slug && <p className="text-[11px] text-destructive">{errors.slug.message}</p>}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-text-secondary">Primary Contact Person</label>
                  <Input placeholder="e.g. Aarav Mehta" {...register('primaryContactName')} className="bg-surface" />
                  {errors.primaryContactName && (
                    <p className="text-[11px] text-destructive">{errors.primaryContactName.message}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-text-secondary">Contact Email (Owner Login)</label>
                  <Input type="email" placeholder="client@company.in" {...register('email')} className="bg-surface" />
                  {errors.email && <p className="text-[11px] text-destructive">{errors.email.message}</p>}
                </div>

                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-xs font-medium text-text-secondary">Contact Phone / WhatsApp</label>
                  <Input placeholder="+91 98765 43210" {...register('phone')} className="bg-surface" />
                  {errors.phone && <p className="text-[11px] text-destructive">{errors.phone.message}</p>}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: WEBSITE, CMS & TECHNICAL INFRASTRUCTURE */}
          {currentStep === 2 && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div className="border-b border-border pb-3">
                <h2 className="text-base font-bold text-text-primary">Website, CMS & Technical Infrastructure</h2>
                <p className="text-xs text-text-secondary">
                  Specify live URLs, Sanity CMS studio links, and hosting provider. These are displayed directly to the client in their portal.
                </p>
              </div>

              {/* Business Architecture Type */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-text-secondary">Business Model</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label
                    className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-start gap-3 ${
                      formValues.businessType === 'portfolio'
                        ? 'bg-accent-subtle/50 border-accent text-text-primary'
                        : 'bg-surface-overlay/50 border-border text-text-secondary hover:border-accent/40'
                    }`}
                  >
                    <input
                      type="radio"
                      value="portfolio"
                      className="sr-only"
                      {...register('businessType')}
                    />
                    <Building2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-text-primary">Studio & Portfolio</p>
                      <p className="text-[11px] text-text-secondary mt-0.5">
                        For architects, designers, law firms, consultancies. Features Project Showcase, Team, and CMS.
                      </p>
                    </div>
                  </label>

                  <label
                    className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-start gap-3 ${
                      formValues.businessType === 'ecommerce'
                        ? 'bg-accent-subtle/50 border-accent text-text-primary'
                        : 'bg-surface-overlay/50 border-border text-text-secondary hover:border-accent/40'
                    }`}
                  >
                    <input
                      type="radio"
                      value="ecommerce"
                      className="sr-only"
                      {...register('businessType')}
                    />
                    <Globe className="w-5 h-5 text-info shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-text-primary">E-commerce & Store</p>
                      <p className="text-[11px] text-text-secondary mt-0.5">
                        For product brands. Features Product Catalogs, Inventory, Orders, and Checkout.
                      </p>
                    </div>
                  </label>
                </div>
              </div>

              {/* CMS Integration Section */}
              <div className="p-4 rounded-xl bg-surface-overlay/60 border border-border space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-text-primary">
                  <HardDrive className="w-4 h-4 text-accent" />
                  <span>Headless Content Management System (CMS)</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-text-secondary">CMS Engine</label>
                    <Select
                      value={formValues.cmsType}
                      onValueChange={(val) => {
                        setValue('cmsType', val)
                        if (val === 'sanity' && !formValues.cmsStudioUrl && formValues.slug) {
                          setValue('cmsStudioUrl', `https://${formValues.slug}.sanity.studio`)
                        }
                      }}
                    >
                      <SelectTrigger className="h-9 w-full bg-surface text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sanity">Sanity Studio (Recommended)</SelectItem>
                        <SelectItem value="strapi">Strapi CMS</SelectItem>
                        <SelectItem value="wordpress">WordPress Headless</SelectItem>
                        <SelectItem value="custom_headless">Custom Headless / Decap</SelectItem>
                        <SelectItem value="none">No CMS / Static Codebase</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-text-secondary">CMS Studio URL (Client Login)</label>
                    <Input
                      placeholder="https://aurastudio.sanity.studio"
                      {...register('cmsStudioUrl')}
                      className="bg-surface font-mono text-xs"
                    />
                    {errors.cmsStudioUrl && <p className="text-[11px] text-destructive">{errors.cmsStudioUrl.message}</p>}
                  </div>
                </div>

                {formValues.cmsType === 'sanity' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-medium text-text-secondary">Sanity Project ID</label>
                      <Input
                        placeholder="e.g. a7x9bq12"
                        {...register('sanityProjectId')}
                        className="bg-surface font-mono text-xs"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-medium text-text-secondary">Sanity Dataset</label>
                      <Input
                        placeholder="production"
                        {...register('sanityDataset')}
                        className="bg-surface font-mono text-xs"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Website Domains & Hosting */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-text-secondary">Live Production URL</label>
                  <Input
                    placeholder="https://aurastudio.in"
                    {...register('websiteUrl')}
                    className="bg-surface font-mono text-xs"
                  />
                  {errors.websiteUrl && <p className="text-[11px] text-destructive">{errors.websiteUrl.message}</p>}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-text-secondary">Staging / Preview URL</label>
                  <Input
                    placeholder="https://aura-preview.webbound.app"
                    {...register('stagingUrl')}
                    className="bg-surface font-mono text-xs"
                  />
                  {errors.stagingUrl && <p className="text-[11px] text-destructive">{errors.stagingUrl.message}</p>}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-text-secondary">Hosting Provider</label>
                  <Select
                    value={formValues.hostingProvider}
                    onValueChange={(val) => setValue('hostingProvider', val)}
                  >
                    <SelectTrigger className="h-9 w-full bg-surface text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="vercel">Vercel Edge Platform (Recommended)</SelectItem>
                      <SelectItem value="firebase_hosting">Google Firebase Hosting</SelectItem>
                      <SelectItem value="netlify">Netlify</SelectItem>
                      <SelectItem value="custom">Custom AWS / Cloudflare Server</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-text-secondary">GitHub Code Repository (Internal)</label>
                  <Input
                    placeholder="https://github.com/webbound-clients/aura"
                    {...register('repoUrl')}
                    className="bg-surface font-mono text-xs"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: PLAN & BILLING */}
          {currentStep === 3 && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="border-b border-border pb-3">
                <h2 className="text-base font-bold text-text-primary">Subscription & Retainer Plan</h2>
                <p className="text-xs text-text-secondary">
                  Define the monthly or annual maintenance contract for this client.
                </p>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-medium text-text-secondary">Select Plan Tier</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { id: 'standard', name: 'Standard Retainer', rate: 1999, desc: 'Vercel Edge Hosting, 99.9% Uptime, Content Edits' },
                    { id: 'growth', name: 'Growth Retainer', rate: 2999, desc: 'Priority Support Tickets, Sanity CMS QA, SEO Analytics' },
                    { id: 'enterprise', name: 'Enterprise Retainer', rate: 5999, desc: 'E-commerce Ops, 24/7 SLA, Dedicated Account Lead' },
                    { id: 'maintenance_plus', name: 'Maintenance+', rate: 1499, desc: 'Security, Backups & Domain SSL Care' },
                  ].map((p) => (
                    <label
                      key={p.id}
                      className={`p-3 rounded-xl border cursor-pointer transition-all ${
                        formValues.plan === p.id
                          ? 'bg-accent-subtle/50 border-accent text-text-primary'
                          : 'bg-surface-overlay/50 border-border text-text-secondary'
                      }`}
                    >
                      <input
                        type="radio"
                        value={p.id}
                        className="sr-only"
                        {...register('plan')}
                        onChange={() => {
                          setValue('plan', p.id)
                          setValue('monthlyRate', p.rate)
                        }}
                      />
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-text-primary">{p.name}</span>
                        <span className="font-mono text-xs font-semibold text-success">₹{p.rate}/mo</span>
                      </div>
                      <p className="text-[11px] text-text-tertiary mt-1">{p.desc}</p>
                    </label>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-text-secondary">Monthly Rate (₹ INR)</label>
                  <Input
                    type="number"
                    {...register('monthlyRate', { valueAsNumber: true })}
                    className="bg-surface"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-text-secondary">Billing Frequency</label>
                  <Select
                    value={formValues.billingCycle}
                    onValueChange={(val) => setValue('billingCycle', val)}
                  >
                    <SelectTrigger className="h-9 w-full bg-surface text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="monthly">Monthly Invoicing</SelectItem>
                      <SelectItem value="annual">Annual Advance (12 months)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-1.5 pt-2">
                <label className="text-xs font-medium text-text-secondary">Internal Agency Notes (Optional)</label>
                <Input placeholder="e.g. Scope includes custom landing pages and WhatsApp chat widget." {...register('notes')} className="bg-surface" />
              </div>
            </div>
          )}

          {/* STEP 4: REVIEW & LAUNCH */}
          {currentStep === 4 && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div className="border-b border-border pb-3">
                <h2 className="text-base font-bold text-text-primary">Review & Finalize Onboarding</h2>
                <p className="text-xs text-text-secondary">
                  Verify the client profile, CMS connections, and subscription specs before provisioning.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-surface-overlay/40 divide-y divide-border text-xs">
                {/* Organization & Owner */}
                <div className="p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-text-primary text-sm">{formValues.name}</span>
                    <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-accent-subtle text-accent border border-accent/20 font-semibold uppercase">
                      {formValues.plan} Plan
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-text-secondary text-[11px]">
                    <div>
                      <span className="text-text-tertiary block">Owner Name:</span>
                      <span className="font-medium text-text-primary">{formValues.primaryContactName}</span>
                    </div>
                    <div>
                      <span className="text-text-tertiary block">Email:</span>
                      <span className="font-mono text-text-primary">{formValues.email}</span>
                    </div>
                    <div>
                      <span className="text-text-tertiary block">Phone:</span>
                      <span className="font-mono text-text-primary">{formValues.phone}</span>
                    </div>
                  </div>
                </div>

                {/* CMS & Technical Links */}
                <div className="p-4 space-y-2">
                  <span className="font-semibold text-text-primary uppercase tracking-wider text-[10px] font-mono block">
                    Configured Infrastructure & Links:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                    <div className="p-2.5 rounded-lg bg-surface border border-border space-y-0.5">
                      <span className="text-text-tertiary block font-mono text-[10px]">CMS Studio Access:</span>
                      <span className="font-mono text-accent font-semibold truncate block">
                        {formValues.cmsStudioUrl || `${formValues.cmsType?.toUpperCase()} (Direct Access)`}
                      </span>
                    </div>

                    <div className="p-2.5 rounded-lg bg-surface border border-border space-y-0.5">
                      <span className="text-text-tertiary block font-mono text-[10px]">Live Production Domain:</span>
                      <span className="font-mono text-text-primary truncate block">
                        {formValues.websiteUrl || `${formValues.slug}.webbound.app (Staging)`}
                      </span>
                    </div>

                    <div className="p-2.5 rounded-lg bg-surface border border-border space-y-0.5">
                      <span className="text-text-tertiary block font-mono text-[10px]">Hosting Provider:</span>
                      <span className="font-semibold text-text-primary uppercase">
                        {formValues.hostingProvider} Edge Network
                      </span>
                    </div>

                    <div className="p-2.5 rounded-lg bg-surface border border-border space-y-0.5">
                      <span className="text-text-tertiary block font-mono text-[10px]">Monthly Retainer:</span>
                      <span className="font-mono font-bold text-success">
                        ₹{(Number(formValues.monthlyRate) || 0).toLocaleString('en-IN')}/mo ({formValues.billingCycle})
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-4 border-t border-border">
            {currentStep > 1 ? (
              <Button type="button" variant="outline" size="sm" onClick={handleBack}>
                <ArrowLeft className="w-3.5 h-3.5 mr-1" />
                Back
              </Button>
            ) : (
              <div />
            )}

            {currentStep < 4 ? (
              <Button type="button" size="sm" onClick={handleNext}>
                <span>Continue</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Button>
            ) : (
              <Button type="submit" size="sm" isLoading={createOrgMutation.isPending} className="bg-success text-white hover:bg-success/90">
                <Sparkles className="w-3.5 h-3.5 mr-1" />
                Provision & Launch Organization
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
