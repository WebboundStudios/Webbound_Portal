import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import { organizationSchema } from '@/schemas/org.schema'
import { useCreateOrganization } from '@/hooks/useOrganizations'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ClientCredentialsModal } from './ClientCredentialsModal'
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
  KeyRound,
  Eye,
  EyeOff,
  RefreshCw,
  ShoppingBag,
} from 'lucide-react'

export function CreateOrgWizard() {
  const navigate = useNavigate()
  const createOrgMutation = useCreateOrganization()
  const [currentStep, setCurrentStep] = useState(1)
  const [showPassword, setShowPassword] = useState(false)
  const [createdOrgModalData, setCreatedOrgModalData] = useState(null)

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
      password: '',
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

  // Generate strong random temporary password
  const generateRandomPassword = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789!@#$'
    let pass = 'Portal@'
    for (let i = 0; i < 8; i++) {
      pass += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    setValue('password', pass)
  }

  const validateStep = async (step) => {
    if (step === 1) {
      return await trigger(['name', 'slug', 'primaryContactName', 'email', 'phone', 'password'])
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
      setCreatedOrgModalData(created)
    } catch (err) {
      console.error('Failed to create organization:', err)
    }
  }

  const steps = [
    { num: 1, label: 'Business & Access', icon: Building2 },
    { num: 2, label: 'Website & CMS', icon: Globe },
    { num: 3, label: 'Plan & Billing', icon: CreditCard },
    { num: 4, label: 'Review & Launch', icon: CheckCircle2 },
  ]

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Credentials Modal upon successful creation */}
      {createdOrgModalData && (
        <ClientCredentialsModal
          isOpen={!!createdOrgModalData}
          orgData={createdOrgModalData}
          onClose={() => {
            setCreatedOrgModalData(null)
            navigate(`/organizations/${createdOrgModalData.id}`)
          }}
          onNavigateToOrg={() => {
            setCreatedOrgModalData(null)
            navigate(`/organizations/${createdOrgModalData.id}`)
          }}
        />
      )}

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
          {/* STEP 1: BUSINESS PROFILE & CREDENTIALS */}
          {currentStep === 1 && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="border-b border-border pb-3">
                <h2 className="text-base font-bold text-text-primary">Client Business & Access Profile</h2>
                <p className="text-xs text-text-secondary">
                  Enter organization details and configure the client's initial login credentials for the Client Portal.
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
                  <label className="text-xs font-medium text-text-secondary">Contact Phone / WhatsApp</label>
                  <Input placeholder="+91 98765 43210" {...register('phone')} className="bg-surface" />
                  {errors.phone && <p className="text-[11px] text-destructive">{errors.phone.message}</p>}
                </div>

                {/* Login Credentials Sub-Card */}
                <div className="sm:col-span-2 p-4 rounded-xl bg-surface-raised border border-border space-y-3 pt-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-text-primary">
                      <KeyRound className="w-3.5 h-3.5 text-accent" />
                      <span>Client Platform Login Credentials</span>
                    </div>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-accent-subtle text-accent border border-accent/20">
                      Auto-Provisioned Owner Account
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[11px] font-medium text-text-secondary">Client Login Email</label>
                      <Input
                        type="email"
                        placeholder="client@business.in"
                        {...register('email')}
                        className="bg-surface font-mono text-xs"
                      />
                      {errors.email && <p className="text-[11px] text-destructive">{errors.email.message}</p>}
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <label className="text-[11px] font-medium text-text-secondary">Initial Password</label>
                        <button
                          type="button"
                          onClick={generateRandomPassword}
                          className="text-[10px] font-semibold text-accent hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <RefreshCw className="w-2.5 h-2.5" />
                          <span>Generate Strong</span>
                        </button>
                      </div>
                      <div className="relative">
                        <Input
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Auto-generated if left blank"
                          {...register('password')}
                          className="bg-surface font-mono text-xs pr-8"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-text-tertiary hover:text-text-primary transition-colors cursor-pointer"
                        >
                          {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                      {errors.password && <p className="text-[11px] text-destructive">{errors.password.message}</p>}
                    </div>
                  </div>
                  <p className="text-[10px] text-text-tertiary">
                    These credentials will allow the client to sign into their dedicated client portal dashboard at <code className="text-accent">/login</code>.
                  </p>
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
                  Specify live URLs, Sanity CMS studio links, and hosting provider.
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
                        For architects, designers, consultancies. Features Project Showcase, Inquiries, and Content CMS.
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
                    <ShoppingBag className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-text-primary">E-Commerce & Store</p>
                      <p className="text-[11px] text-text-secondary mt-0.5">
                        For online retailers. Features Product Catalog, Orders & Inventory fulfillment, and Sales analytics.
                      </p>
                    </div>
                  </label>
                </div>
              </div>

              {/* URLs & Hosting */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-xs font-medium text-text-secondary">Production Website URL</label>
                  <Input placeholder="https://aurastudio.in" {...register('websiteUrl')} className="bg-surface font-mono" />
                  {errors.websiteUrl && <p className="text-[11px] text-destructive">{errors.websiteUrl.message}</p>}
                </div>

                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-xs font-medium text-text-secondary">Staging Preview URL</label>
                  <Input placeholder="https://preview.example.com" {...register('stagingUrl')} className="bg-surface font-mono" />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-text-secondary">CMS Engine</label>
                  <Select value={formValues.cmsType} onValueChange={(val) => setValue('cmsType', val)}>
                    <SelectTrigger className="bg-surface">
                      <SelectValue placeholder="Select CMS" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sanity">Sanity Studio (Headless)</SelectItem>
                      <SelectItem value="strapi">Strapi CMS</SelectItem>
                      <SelectItem value="wordpress">Headless WordPress</SelectItem>
                      <SelectItem value="none">Static / Custom</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-text-secondary">Hosting Provider</label>
                  <Select value={formValues.hostingProvider} onValueChange={(val) => setValue('hostingProvider', val)}>
                    <SelectTrigger className="bg-surface">
                      <SelectValue placeholder="Select Provider" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="vercel">Vercel Edge Network</SelectItem>
                      <SelectItem value="firebase_hosting">Firebase Hosting</SelectItem>
                      <SelectItem value="netlify">Netlify Edge</SelectItem>
                      <SelectItem value="custom">Custom Server</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: PLAN & BILLING */}
          {currentStep === 3 && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="border-b border-border pb-3">
                <h2 className="text-base font-bold text-text-primary">Plan & Retainer Configuration</h2>
                <p className="text-xs text-text-secondary">
                  Configure the monthly retainer rate and maintenance tier for this organization.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {['standard', 'growth', 'enterprise'].map((p) => (
                  <label
                    key={p}
                    className={`p-4 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                      formValues.plan === p
                        ? 'bg-accent-subtle/50 border-accent text-text-primary'
                        : 'bg-surface-overlay/50 border-border text-text-secondary hover:border-accent/40'
                    }`}
                  >
                    <input type="radio" value={p} className="sr-only" {...register('plan')} />
                    <div>
                      <span className="font-bold text-xs capitalize text-text-primary block">{p} Plan</span>
                      <span className="text-[11px] text-text-secondary mt-1 block">
                        {p === 'standard' ? 'Essential hosting & support' : p === 'growth' ? 'Active CMS & monthly updates' : 'Full-stack enterprise retainer'}
                      </span>
                    </div>
                  </label>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-text-secondary">Monthly Rate (INR ₹)</label>
                  <Input
                    type="number"
                    placeholder="2999"
                    {...register('monthlyRate', { valueAsNumber: true })}
                    className="bg-surface font-mono"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-text-secondary">Billing Cycle</label>
                  <Select value={formValues.billingCycle} onValueChange={(val) => setValue('billingCycle', val)}>
                    <SelectTrigger className="bg-surface">
                      <SelectValue placeholder="Select Cycle" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="monthly">Monthly Recurring</SelectItem>
                      <SelectItem value="annual">Annual Prepaid</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: REVIEW & LAUNCH */}
          {currentStep === 4 && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div className="border-b border-border pb-3">
                <h2 className="text-base font-bold text-text-primary">Review & Provision Client Platform</h2>
                <p className="text-xs text-text-secondary">
                  Verify the client profile, login credentials, and subscription specs before provisioning.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-surface-raised divide-y divide-border text-xs">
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

                {/* Generated Credentials Preview */}
                <div className="p-4 space-y-2 bg-surface-overlay/50">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-text-primary">
                    <KeyRound className="w-3.5 h-3.5 text-accent" />
                    <span>Client Portal Access Summary</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] pt-1">
                    <div className="p-2.5 rounded-lg bg-surface border border-border space-y-0.5">
                      <span className="text-text-tertiary block font-mono text-[10px]">Authorized Login Email:</span>
                      <span className="font-mono font-bold text-text-primary truncate block">{formValues.email}</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-surface border border-border space-y-0.5">
                      <span className="text-text-tertiary block font-mono text-[10px]">Initial Temporary Password:</span>
                      <span className="font-mono font-bold text-accent truncate block">
                        {formValues.password || 'Auto-generated on launch'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* CMS & Technical Links */}
                <div className="p-4 space-y-2">
                  <span className="font-semibold text-text-primary uppercase tracking-wider text-[10px] font-mono block">
                    Configured Infrastructure:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                    <div className="p-2.5 rounded-lg bg-surface border border-border space-y-0.5">
                      <span className="text-text-tertiary block font-mono text-[10px]">Production Domain:</span>
                      <span className="font-mono text-text-primary truncate block">
                        {formValues.websiteUrl || 'No custom domain configured'}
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
              <Button
                type="submit"
                size="sm"
                isLoading={createOrgMutation.isPending}
                className="bg-success text-white hover:bg-success/90"
              >
                <Sparkles className="w-3.5 h-3.5 mr-1" />
                Provision Client & Generate Credentials
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
