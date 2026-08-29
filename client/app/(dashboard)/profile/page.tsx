'use client'

import React, { useState } from 'react'
import {
  User,
  Building2,
  Mail,
  Phone,
  Shield,
  Key,
  CheckCircle2,
  Sparkles,
  Smartphone,
  Laptop,
  Save,
  Globe,
  MapPin,
  Lock,
  Camera,
  AlertCircle,
} from 'lucide-react'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { cn } from '@/lib/utils'

export default function ProfilePage() {
  const { user, firebaseUser } = useAuth()

  const [fullName, setFullName] = useState(
    user?.displayName || firebaseUser?.displayName || 'Rajesh Mehta'
  )
  const [email, setEmail] = useState(
    user?.email || firebaseUser?.email || 'rajesh@auraarchitects.com'
  )
  const [phone, setPhone] = useState('+91 98102 44321')
  const [role, setRole] = useState('Principal Architect / Managing Director')
  const [companyName, setCompanyName] = useState('Aura Architecture & Spatial Design')
  const [websiteUrl, setWebsiteUrl] = useState('https://aura-architects.webbound.in')
  const [gstin, setGstin] = useState('07AABCA1234F1Z5')
  const [address, setAddress] = useState('Level 6, One Horizon Center, Golf Course Road, DLF Phase 5, Gurugram, Haryana 122002')
  
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true)
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [isSaved, setIsSaved] = useState(false)
  const [saveMessage, setSaveMessage] = useState('')

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaved(true)
    setSaveMessage('Profile and studio information updated successfully.')
    setTimeout(() => setIsSaved(false), 3000)
  }

  const handleSaveSecurity = (e: React.FormEvent) => {
    e.preventDefault()
    if (newPassword && newPassword !== confirmPassword) {
      alert('New passwords do not match.')
      return
    }
    setIsSaved(true)
    setSaveMessage('Security credentials and password updated successfully.')
    setCurrentPassword('')
    setNewPassword('')
    setConfirmPassword('')
    setTimeout(() => setIsSaved(false), 3000)
  }

  const userInitial = fullName ? fullName.charAt(0).toUpperCase() : 'A'

  return (
    <div className="space-y-6 max-w-6xl">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-border">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-text-primary">
              Account & Studio Profile
            </h1>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
              <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
              Verified Client
            </span>
          </div>
          <p className="text-xs text-text-secondary mt-1">
            Manage your personal login credentials, studio contact details, and organization metadata.
          </p>
        </div>

        {isSaved && (
          <div className="px-3.5 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4" />
            <span>{saveMessage}</span>
          </div>
        )}
      </div>

      {/* Main Grid: Left side avatar + summary / Right side forms */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Account Overview Card */}
        <div className="space-y-6">
          {/* Avatar Profile Card */}
          <div className="p-6 rounded-3xl bg-surface-card border border-border shadow-sm text-center space-y-4">
            <div className="relative w-24 h-24 mx-auto">
              <div className="w-full h-full rounded-2xl bg-accent text-primary-foreground flex items-center justify-center text-3xl font-extrabold shadow-md border-2 border-surface">
                {userInitial}
              </div>
              <button
                type="button"
                className="absolute -bottom-1 -right-1 p-2 rounded-xl bg-surface border border-border text-text-secondary hover:text-text-primary shadow-sm hover:scale-105 transition-all cursor-pointer"
                title="Update Profile Photo"
              >
                <Camera className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-1">
              <h2 className="text-base font-bold text-text-primary">{fullName}</h2>
              <p className="text-xs text-text-tertiary">{role}</p>
              <p className="text-xs font-medium text-accent">{companyName}</p>
            </div>

            <div className="pt-3 border-t border-border space-y-2 text-left text-xs">
              <div className="flex items-center justify-between text-text-secondary">
                <span>Client ID:</span>
                <span className="font-mono font-bold text-text-primary">WB-CLI-9082</span>
              </div>
              <div className="flex items-center justify-between text-text-secondary">
                <span>Retainer Tier:</span>
                <span className="font-semibold text-emerald-500">Enterprise Growth</span>
              </div>
              <div className="flex items-center justify-between text-text-secondary">
                <span>Account Manager:</span>
                <span className="font-medium text-text-primary">Aryan (Webbound)</span>
              </div>
              <div className="flex items-center justify-between text-text-secondary">
                <span>Member Since:</span>
                <span className="font-mono text-text-tertiary">Nov 2024</span>
              </div>
            </div>
          </div>

          {/* Active Sessions Card */}
          <div className="p-6 rounded-3xl bg-surface-card border border-border shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-text-primary flex items-center gap-2">
              <Laptop className="w-4 h-4 text-accent" />
              <span>Active Authorized Sessions</span>
            </h3>

            <div className="space-y-3">
              <div className="p-3 rounded-2xl bg-surface border border-border space-y-1 shadow-xs">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-text-primary flex items-center gap-1.5">
                    <Laptop className="w-3.5 h-3.5 text-emerald-500" />
                    macOS • Chrome Browser
                  </span>
                  <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-emerald-500/10 text-emerald-500">
                    Current
                  </span>
                </div>
                <p className="text-[11px] text-text-tertiary font-mono">
                  Gurugram, India • IP 103.24.12.8
                </p>
              </div>

              <div className="p-3 rounded-2xl bg-surface border border-border space-y-1 shadow-xs">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-text-primary flex items-center gap-1.5">
                    <Smartphone className="w-3.5 h-3.5 text-text-tertiary" />
                    iPhone 16 Pro • Safari
                  </span>
                  <span className="text-[10px] text-text-tertiary">
                    2 hours ago
                  </span>
                </div>
                <p className="text-[11px] text-text-tertiary font-mono">
                  New Delhi, India • IP 122.160.44.19
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right 2 Columns: Forms */}
        <div className="lg:col-span-2 space-y-6">
          {/* Section 1: Personal & Contact Information */}
          <form
            onSubmit={handleSaveProfile}
            className="p-6 sm:p-7 rounded-3xl bg-surface-card border border-border shadow-sm space-y-5"
          >
            <div className="space-y-1">
              <h2 className="text-sm font-bold text-text-primary flex items-center gap-2">
                <User className="w-4 h-4 text-accent" />
                <span>Personal & Direct Contact Details</span>
              </h2>
              <p className="text-xs text-text-secondary">
                Primary contact information used for critical studio escalations and ticket notifications.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-text-primary">
                  Full Name
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-surface border border-border rounded-xl text-xs text-text-primary focus:outline-none focus:border-accent transition-colors"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-text-primary">
                  Work Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-surface border border-border rounded-xl text-xs text-text-primary focus:outline-none focus:border-accent transition-colors"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-text-primary">
                  Phone / WhatsApp Number
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-surface border border-border rounded-xl text-xs text-text-primary focus:outline-none focus:border-accent transition-colors font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-text-primary">
                  Studio Role / Job Title
                </label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-surface border border-border rounded-xl text-xs text-text-primary focus:outline-none focus:border-accent transition-colors"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary hover:bg-accent-hover text-primary-foreground text-xs font-semibold shadow-sm transition-colors cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Profile Changes</span>
              </button>
            </div>
          </form>

          {/* Section 2: Studio Organization & Legal Entity */}
          <form
            onSubmit={handleSaveProfile}
            className="p-6 sm:p-7 rounded-3xl bg-surface-card border border-border shadow-sm space-y-5"
          >
            <div className="space-y-1">
              <h2 className="text-sm font-bold text-text-primary flex items-center gap-2">
                <Building2 className="w-4 h-4 text-accent" />
                <span>Studio Entity & Billing Metadata</span>
              </h2>
              <p className="text-xs text-text-secondary">
                Company information printed on GST invoices and legal client agreements.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-text-primary">
                  Registered Organization Name
                </label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-surface border border-border rounded-xl text-xs text-text-primary focus:outline-none focus:border-accent transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-text-primary">
                  Primary Website Domain
                </label>
                <input
                  type="text"
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-surface border border-border rounded-xl text-xs text-text-primary focus:outline-none focus:border-accent transition-colors font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-text-primary">
                  GSTIN / Tax Identification
                </label>
                <input
                  type="text"
                  value={gstin}
                  onChange={(e) => setGstin(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-surface border border-border rounded-xl text-xs text-text-primary focus:outline-none focus:border-accent transition-colors font-mono uppercase"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-semibold text-text-primary">
                  Registered Studio Office Address
                </label>
                <textarea
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-surface border border-border rounded-xl text-xs text-text-primary focus:outline-none focus:border-accent transition-colors leading-relaxed"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary hover:bg-accent-hover text-primary-foreground text-xs font-semibold shadow-sm transition-colors cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Studio Info</span>
              </button>
            </div>
          </form>

          {/* Section 3: Password & Security */}
          <form
            onSubmit={handleSaveSecurity}
            className="p-6 sm:p-7 rounded-3xl bg-surface-card border border-border shadow-sm space-y-5"
          >
            <div className="space-y-1">
              <h2 className="text-sm font-bold text-text-primary flex items-center gap-2">
                <Shield className="w-4 h-4 text-accent" />
                <span>Security & Authentication</span>
              </h2>
              <p className="text-xs text-text-secondary">
                Update account password and manage two-factor authentication.
              </p>
            </div>

            {/* 2FA Toggle Row */}
            <div className="p-4 rounded-2xl bg-surface border border-border flex items-center justify-between gap-4 shadow-xs">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center justify-center mt-0.5">
                  <Shield className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-text-primary">Two-Factor Authentication (2FA)</p>
                  <p className="text-[11px] text-text-secondary">
                    Require OTP verification on new device logins via authenticated email.
                  </p>
                </div>
              </div>

              <div
                onClick={() => setTwoFactorEnabled(!twoFactorEnabled)}
                className={cn(
                  'w-10 h-6 rounded-full p-1 transition-colors cursor-pointer flex items-center flex-shrink-0',
                  twoFactorEnabled ? 'bg-primary justify-end' : 'bg-surface-overlay justify-start border border-border'
                )}
              >
                <div className="w-4 h-4 rounded-full bg-white dark:bg-black shadow-sm" />
              </div>
            </div>

            {/* Password Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-text-primary">
                  Current Password
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-surface border border-border rounded-xl text-xs text-text-primary focus:outline-none focus:border-accent transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-text-primary">
                  New Password
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-surface border border-border rounded-xl text-xs text-text-primary focus:outline-none focus:border-accent transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-text-primary">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-surface border border-border rounded-xl text-xs text-text-primary focus:outline-none focus:border-accent transition-colors"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-surface hover:bg-surface-overlay border border-border text-xs font-semibold text-text-primary transition-colors cursor-pointer"
              >
                <Key className="w-3.5 h-3.5 text-accent" />
                <span>Update Password</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
