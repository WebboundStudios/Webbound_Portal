'use client'

import React, { useState } from 'react'
import {
  FileText,
  Star,
  HelpCircle,
  Users,
  Briefcase,
  Plus,
  Trash2,
  Edit2,
  Check,
  X,
} from 'lucide-react'
import type {
  WebsiteContentData,
  TestimonialItem,
  FaqItem,
  TeamMemberItem,
  PortfolioItem,
} from '../types/website.types'
import type { WebsiteFeature } from '@/types'
import { cn } from '@/lib/utils'

interface ContentEditorProps {
  content: WebsiteContentData
  enabledFeatures?: WebsiteFeature[]
  onChange: (updated: WebsiteContentData) => void
}

export function ContentEditor({
  content,
  enabledFeatures = [],
  onChange,
}: ContentEditorProps) {
  const [activeSection, setActiveSection] = useState<'general' | 'testimonials' | 'faqs' | 'team' | 'portfolio'>('general')

  // Form field state for editing General
  const handleGeneralChange = (field: keyof WebsiteContentData['general'], value: string) => {
    onChange({
      ...content,
      general: {
        ...content.general,
        [field]: value,
      },
    })
  }

  // Testimonial helpers
  const handleAddTestimonial = () => {
    const newItem: TestimonialItem = {
      id: `t-${Date.now()}`,
      author: 'Client Name',
      role: 'Role / Title',
      company: 'Company Name',
      content: 'Add a new client quote or testimonial feedback here...',
      rating: 5,
    }
    onChange({
      ...content,
      testimonials: [newItem, ...content.testimonials],
    })
  }

  const handleDeleteTestimonial = (id: string) => {
    onChange({
      ...content,
      testimonials: content.testimonials.filter((t) => t.id !== id),
    })
  }

  // FAQ helpers
  const handleAddFaq = () => {
    const newFaq: FaqItem = {
      id: `faq-${Date.now()}`,
      question: 'New Frequently Asked Question',
      answer: 'Provide a clear, detailed answer to common questions about your service.',
      category: 'General',
    }
    onChange({
      ...content,
      faqs: [newFaq, ...content.faqs],
    })
  }

  const handleDeleteFaq = (id: string) => {
    onChange({
      ...content,
      faqs: content.faqs.filter((f) => f.id !== id),
    })
  }

  // Team helpers
  const handleAddTeam = () => {
    const newMember: TeamMemberItem = {
      id: `tm-${Date.now()}`,
      name: 'Team Member Name',
      role: 'Position / Title',
      bio: 'Short professional biography describing experience and specialties.',
    }
    onChange({
      ...content,
      team: [newMember, ...content.team],
    })
  }

  const handleDeleteTeam = (id: string) => {
    onChange({
      ...content,
      team: content.team.filter((tm) => tm.id !== id),
    })
  }

  // Portfolio helpers
  const handleAddPortfolio = () => {
    const newProject: PortfolioItem = {
      id: `p-${Date.now()}`,
      title: 'New Featured Project',
      category: 'Architecture',
      description: 'Overview of the project goals, design strategy, and final outcome.',
      imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    }
    onChange({
      ...content,
      portfolio: [newProject, ...content.portfolio],
    })
  }

  const handleDeletePortfolio = (id: string) => {
    onChange({
      ...content,
      portfolio: content.portfolio.filter((p) => p.id !== id),
    })
  }

  const navTabs = [
    { id: 'general', label: 'General & Hero', icon: FileText, always: true },
    { id: 'testimonials', label: 'Testimonials', icon: Star, feature: 'Testimonials' },
    { id: 'faqs', label: 'FAQs', icon: HelpCircle, feature: 'FAQ' },
    { id: 'team', label: 'Team', icon: Users, feature: 'Team' },
    { id: 'portfolio', label: 'Portfolio', icon: Briefcase, feature: 'Portfolio' },
  ].filter((tab) => tab.always || enabledFeatures.includes(tab.feature as WebsiteFeature))

  return (
    <div className="space-y-6">
      {/* Section Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-zinc-800">
        {navTabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeSection === tab.id

          return (
            <button
              key={tab.id}
              onClick={() => setActiveSection(tab.id as typeof activeSection)}
              className={cn(
                'flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-150 cursor-pointer',
                isActive
                  ? 'bg-indigo-600/15 text-indigo-400 border border-indigo-500/30 shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900 border border-transparent'
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          )
        })}
      </div>

      {/* 1. General & Hero Info Section */}
      {activeSection === 'general' && (
        <div className="space-y-6 animate-in fade-in duration-150">
          <div className="p-6 rounded-2xl bg-[#18181b] border border-zinc-800 space-y-4">
            <h3 className="text-sm font-bold text-white">Hero & Brand Header</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider">
                  Business Name
                </label>
                <input
                  type="text"
                  value={content.general.businessName}
                  onChange={(e) => handleGeneralChange('businessName', e.target.value)}
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider">
                  Brand Tagline
                </label>
                <input
                  type="text"
                  value={content.general.tagline}
                  onChange={(e) => handleGeneralChange('tagline', e.target.value)}
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="sm:col-span-2 space-y-1.5">
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider">
                  Hero Main Heading
                </label>
                <input
                  type="text"
                  value={content.general.heroHeading}
                  onChange={(e) => handleGeneralChange('heroHeading', e.target.value)}
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="sm:col-span-2 space-y-1.5">
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider">
                  Hero Subheading Description
                </label>
                <textarea
                  rows={3}
                  value={content.general.heroSubheading}
                  onChange={(e) => handleGeneralChange('heroSubheading', e.target.value)}
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-indigo-500 resize-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider">
                  Primary Button Text
                </label>
                <input
                  type="text"
                  value={content.general.ctaText}
                  onChange={(e) => handleGeneralChange('ctaText', e.target.value)}
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider">
                  Primary Button Link URL
                </label>
                <input
                  type="text"
                  value={content.general.ctaLink}
                  onChange={(e) => handleGeneralChange('ctaLink', e.target.value)}
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#18181b] border border-zinc-800 space-y-4">
            <h3 className="text-sm font-bold text-white">Contact & Location Info</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider">
                  Public Contact Email
                </label>
                <input
                  type="email"
                  value={content.general.contactEmail}
                  onChange={(e) => handleGeneralChange('contactEmail', e.target.value)}
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider">
                  Phone Number
                </label>
                <input
                  type="text"
                  value={content.general.contactPhone}
                  onChange={(e) => handleGeneralChange('contactPhone', e.target.value)}
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="sm:col-span-2 space-y-1.5">
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider">
                  Studio / Physical Address
                </label>
                <input
                  type="text"
                  value={content.general.address}
                  onChange={(e) => handleGeneralChange('address', e.target.value)}
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Testimonials Section */}
      {activeSection === 'testimonials' && (
        <div className="space-y-4 animate-in fade-in duration-150">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white">Client Reviews & Testimonials</h3>
            <button
              onClick={handleAddTestimonial}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Review</span>
            </button>
          </div>

          <div className="space-y-3">
            {content.testimonials.map((item, idx) => (
              <div
                key={item.id}
                className="p-5 rounded-2xl bg-[#18181b] border border-zinc-800 space-y-3"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1">
                    <input
                      type="text"
                      placeholder="Author Name"
                      value={item.author}
                      onChange={(e) => {
                        const updated = [...content.testimonials]
                        updated[idx].author = e.target.value
                        onChange({ ...content, testimonials: updated })
                      }}
                      className="px-3 py-1.5 bg-zinc-950 border border-zinc-800 rounded-xl text-xs font-semibold text-white focus:outline-none focus:border-indigo-500"
                    />
                    <input
                      type="text"
                      placeholder="Role / Title"
                      value={item.role}
                      onChange={(e) => {
                        const updated = [...content.testimonials]
                        updated[idx].role = e.target.value
                        onChange({ ...content, testimonials: updated })
                      }}
                      className="px-3 py-1.5 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-zinc-300 focus:outline-none focus:border-indigo-500"
                    />
                    <input
                      type="text"
                      placeholder="Company"
                      value={item.company}
                      onChange={(e) => {
                        const updated = [...content.testimonials]
                        updated[idx].company = e.target.value
                        onChange({ ...content, testimonials: updated })
                      }}
                      className="px-3 py-1.5 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-zinc-300 focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <button
                    onClick={() => handleDeleteTestimonial(item.id)}
                    className="p-1.5 text-zinc-500 hover:text-red-400 transition-colors"
                    title="Delete review"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <textarea
                  rows={2}
                  placeholder="Testimonial quote..."
                  value={item.content}
                  onChange={(e) => {
                    const updated = [...content.testimonials]
                    updated[idx].content = e.target.value
                    onChange({ ...content, testimonials: updated })
                  }}
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-zinc-200 leading-relaxed focus:outline-none focus:border-indigo-500 resize-none"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. FAQs Section */}
      {activeSection === 'faqs' && (
        <div className="space-y-4 animate-in fade-in duration-150">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white">Frequently Asked Questions</h3>
            <button
              onClick={handleAddFaq}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add FAQ</span>
            </button>
          </div>

          <div className="space-y-3">
            {content.faqs.map((faq, idx) => (
              <div
                key={faq.id}
                className="p-5 rounded-2xl bg-[#18181b] border border-zinc-800 space-y-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <input
                    type="text"
                    placeholder="Question..."
                    value={faq.question}
                    onChange={(e) => {
                      const updated = [...content.faqs]
                      updated[idx].question = e.target.value
                      onChange({ ...content, faqs: updated })
                    }}
                    className="flex-1 px-3.5 py-1.5 bg-zinc-950 border border-zinc-800 rounded-xl text-xs font-semibold text-white focus:outline-none focus:border-indigo-500"
                  />

                  <button
                    onClick={() => handleDeleteFaq(faq.id)}
                    className="p-1.5 text-zinc-500 hover:text-red-400 transition-colors"
                    title="Delete question"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <textarea
                  rows={2}
                  placeholder="Answer..."
                  value={faq.answer}
                  onChange={(e) => {
                    const updated = [...content.faqs]
                    updated[idx].answer = e.target.value
                    onChange({ ...content, faqs: updated })
                  }}
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-zinc-200 leading-relaxed focus:outline-none focus:border-indigo-500 resize-none"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. Team Members Section */}
      {activeSection === 'team' && (
        <div className="space-y-4 animate-in fade-in duration-150">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white">Team Profiles</h3>
            <button
              onClick={handleAddTeam}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Member</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {content.team.map((member, idx) => (
              <div
                key={member.id}
                className="p-5 rounded-2xl bg-[#18181b] border border-zinc-800 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={member.name}
                    onChange={(e) => {
                      const updated = [...content.team]
                      updated[idx].name = e.target.value
                      onChange({ ...content, team: updated })
                    }}
                    className="flex-1 px-3 py-1.5 bg-zinc-950 border border-zinc-800 rounded-xl text-xs font-semibold text-white focus:outline-none focus:border-indigo-500"
                  />

                  <button
                    onClick={() => handleDeleteTeam(member.id)}
                    className="p-1.5 text-zinc-500 hover:text-red-400 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <input
                  type="text"
                  placeholder="Role / Title"
                  value={member.role}
                  onChange={(e) => {
                    const updated = [...content.team]
                    updated[idx].role = e.target.value
                    onChange({ ...content, team: updated })
                  }}
                  className="w-full px-3 py-1.5 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-zinc-300 focus:outline-none focus:border-indigo-500"
                />

                <textarea
                  rows={2}
                  placeholder="Biography..."
                  value={member.bio}
                  onChange={(e) => {
                    const updated = [...content.team]
                    updated[idx].bio = e.target.value
                    onChange({ ...content, team: updated })
                  }}
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-zinc-300 leading-relaxed focus:outline-none focus:border-indigo-500 resize-none"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. Portfolio Section */}
      {activeSection === 'portfolio' && (
        <div className="space-y-4 animate-in fade-in duration-150">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white">Portfolio & Projects</h3>
            <button
              onClick={handleAddPortfolio}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Project</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {content.portfolio.map((project, idx) => (
              <div
                key={project.id}
                className="p-5 rounded-2xl bg-[#18181b] border border-zinc-800 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <input
                    type="text"
                    placeholder="Project Title"
                    value={project.title}
                    onChange={(e) => {
                      const updated = [...content.portfolio]
                      updated[idx].title = e.target.value
                      onChange({ ...content, portfolio: updated })
                    }}
                    className="flex-1 px-3 py-1.5 bg-zinc-950 border border-zinc-800 rounded-xl text-xs font-semibold text-white focus:outline-none focus:border-indigo-500"
                  />

                  <button
                    onClick={() => handleDeletePortfolio(project.id)}
                    className="p-1.5 text-zinc-500 hover:text-red-400 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <input
                  type="text"
                  placeholder="Category (e.g. Residential)"
                  value={project.category}
                  onChange={(e) => {
                    const updated = [...content.portfolio]
                    updated[idx].category = e.target.value
                    onChange({ ...content, portfolio: updated })
                  }}
                  className="w-full px-3 py-1.5 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-zinc-300 focus:outline-none focus:border-indigo-500"
                />

                <textarea
                  rows={2}
                  placeholder="Short project overview..."
                  value={project.description}
                  onChange={(e) => {
                    const updated = [...content.portfolio]
                    updated[idx].description = e.target.value
                    onChange({ ...content, portfolio: updated })
                  }}
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-zinc-300 leading-relaxed focus:outline-none focus:border-indigo-500 resize-none"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
