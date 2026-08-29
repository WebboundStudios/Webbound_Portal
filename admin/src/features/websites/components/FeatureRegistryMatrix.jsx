import React from 'react'
import { AVAILABLE_FEATURES } from '@/constants/features'
import { Switch } from '@/components/ui/switch'
import { Button } from '@/components/ui/button'
import {
  BookOpen,
  FolderGit2,
  Image,
  HelpCircle,
  Users,
  Briefcase,
  TrendingUp,
  Calendar,
  Quote,
  ShoppingBag,
  Send,
  HardDrive,
  BarChart3,
  FileText,
  Palette,
  Sliders,
  CheckCircle2,
  Layers,
} from 'lucide-react'

const FEATURE_ICONS = {
  blog: BookOpen,
  portfolio: FolderGit2,
  gallery: Image,
  faq: HelpCircle,
  team: Users,
  careers: Briefcase,
  caseStudies: TrendingUp,
  booking: Calendar,
  testimonials: Quote,
  ecommerce: ShoppingBag,
  contactForms: Send,
  customCms: HardDrive,
  analytics: BarChart3,
  clientDocuments: FileText,
  websiteAssets: Palette,
}

export function FeatureRegistryMatrix({
  website,
  onToggleFeature,
  onOpenConfig,
  isToggling,
}) {
  const enabledFeatures = website?.enabledFeatures || []
  const featureConfigs = website?.featureConfigs || {}

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-border">
        <div>
          <h2 className="text-sm font-bold text-text-primary">Dynamic Feature Registry</h2>
          <p className="text-xs text-text-secondary">
            Enabling or disabling features here immediately adapts the client's dashboard navigation, capabilities, and help guides.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-accent bg-accent-subtle px-2.5 py-1 rounded-full border border-accent/20">
          <Layers className="w-3.5 h-3.5" />
          <span>{enabledFeatures.length} of {AVAILABLE_FEATURES.length} Modules Active</span>
        </div>
      </div>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {AVAILABLE_FEATURES.map((feature) => {
          const isEnabled = enabledFeatures.includes(feature.id)
          const Icon = FEATURE_ICONS[feature.id] || Sliders
          const hasCustomConfig = !!featureConfigs[feature.id]

          return (
            <div
              key={feature.id}
              className={`p-3.5 rounded-xl border transition-all flex flex-col justify-between space-y-3 ${
                isEnabled
                  ? 'bg-surface border-accent/40 shadow-xs'
                  : 'bg-surface-overlay/50 border-border opacity-75 hover:opacity-100'
              }`}
            >
              {/* Card Header: Icon & Toggle Switch */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div
                    className={`p-2 rounded-lg border ${
                      isEnabled
                        ? 'bg-accent-subtle text-accent border-accent/20'
                        : 'bg-surface-overlay text-text-tertiary border-border'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-text-primary leading-none">
                      {feature.label}
                    </h3>
                    <span className="text-[10px] font-mono text-text-tertiary mt-0.5 inline-block">
                      key: {feature.id}
                    </span>
                  </div>
                </div>

                <Switch
                  checked={isEnabled}
                  onCheckedChange={(checked) => onToggleFeature(website.id, feature.id, checked)}
                  disabled={isToggling}
                />
              </div>

              {/* Description */}
              <p className="text-[11px] text-text-secondary line-clamp-2 leading-relaxed">
                {feature.description}
              </p>

              {/* Card Footer: Config Status & Action */}
              <div className="flex items-center justify-between pt-2 border-t border-border/60 text-xs">
                <span className="text-[10px] font-mono">
                  {isEnabled ? (
                    <span className="text-success inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      Active in Client
                    </span>
                  ) : (
                    <span className="text-text-tertiary">Disabled</span>
                  )}
                </span>

                <Button
                  variant="ghost"
                  size="xs"
                  onClick={() => onOpenConfig(feature, featureConfigs[feature.id])}
                  className="text-accent hover:text-accent font-medium text-[11px]"
                >
                  <Sliders className="w-3 h-3 mr-1" />
                  <span>{hasCustomConfig ? 'Customized' : 'Configure'}</span>
                </Button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
